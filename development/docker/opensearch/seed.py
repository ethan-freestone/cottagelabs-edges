import json
import os
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError

OPENSEARCH_URL = os.environ["OPENSEARCH_URL"]
FIXTURES_DIR = Path("/fixtures")


def request(path, method="GET", body=None,
            content_type="application/json", allow_missing=False):
    req = Request(
        f"{OPENSEARCH_URL}{path}",
        data=body.encode() if body is not None else None,
        headers={"Content-Type": content_type},
        method=method,
    )

    try:
        with urlopen(req, timeout=30) as response:
            return json.load(response)
    except HTTPError as error:
        if allow_missing and error.code == 404:
            return None
        raise


def seed(directory):
    index = directory.name
    mappings = (directory / "index.json").read_text()
    records = json.loads(
        (directory / "records.json").read_text()
    )

    # Reindex from scratch every time for reproducibility
    request(
      f"/{index}",
      "DELETE",
      allow_missing=True,
    )

    request(f"/{index}", "PUT", mappings)

    lines = []

    for record in records:
        lines.append(json.dumps({
            "index": {"_id": record["id"]}
        }))
        lines.append(json.dumps(record))

    if lines:
        result = request(
            f"/{index}/_bulk?refresh=true",
            "POST",
            "\n".join(lines) + "\n",
            "application/x-ndjson",
        )

        if result["errors"]:
            raise RuntimeError(
                f"Bulk ingestion failed for {index}: {result}"
            )

    print(f"Seeded {index}: {len(records)} records")


for directory in sorted(FIXTURES_DIR.iterdir()):
    if directory.is_dir():
        seed(directory)