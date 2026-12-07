import { locators } from "vitest/browser";

/*
* This is our generic Edges locator.
*
* It encapsulates the naming convention used by
* edges.util.jsClassSelector() and edges.util.jsClasses().
* */
locators.extend({
  getByEdgesControl(id, namespaces, field) {
    const root = `#${CSS.escape(id)}`;

    const selectors = namespaces.map(namespace => {
      const className = `js-${namespace}_${id}_${field}`;

      return `.${CSS.escape(className)}`;
    });

    return `${root} :is(${selectors.join(", ")})`;
  }
});