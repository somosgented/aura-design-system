/**
 * Agent-policy ESLint rules: claims that used to live only in prose.
 * Merge via createAgentPolicyLintConfig() in eslint.config.mjs.
 */

const BANNED_VALIDATORS = new Set(["zod", "yup", "valibot"]);

function moduleName(source) {
  if (typeof source !== "string") return "";
  if (source === "zod" || source.startsWith("zod/")) return "zod";
  if (source === "yup" || source.startsWith("yup/")) return "yup";
  if (source === "valibot" || source.startsWith("valibot/")) return "valibot";
  return "";
}

const noBannedValidators = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Ban zod, yup, and valibot. Forms validate with ajv via validateFormData.",
    },
    schema: [],
    messages: {
      banned:
        'Do not import "{{name}}". Use ajv JSON Schema with validateFormData from @/utils/web-validation.',
    },
  },
  create(context) {
    function check(node) {
      const name = moduleName(node.source?.value);
      if (!name || !BANNED_VALIDATORS.has(name)) return;
      context.report({ node: node.source, messageId: "banned", data: { name } });
    }
    return {
      ImportDeclaration: check,
      ExportNamedDeclaration(node) {
        if (node.source) check(node);
      },
      ExportAllDeclaration: check,
      CallExpression(node) {
        if (
          node.callee.type === "Identifier" &&
          node.callee.name === "require" &&
          node.arguments[0]?.type === "Literal"
        ) {
          const name = moduleName(node.arguments[0].value);
          if (name) {
            context.report({
              node: node.arguments[0],
              messageId: "banned",
              data: { name },
            });
          }
        }
      },
    };
  },
};

const UPPERCASE_TOKEN = /(?:^|[\s:])uppercase(?:$|[\s"'])/;

function collectClassStrings(node, out) {
  if (!node) return out;
  switch (node.type) {
    case "Literal":
      if (typeof node.value === "string") out.push(node.value);
      break;
    case "JSXExpressionContainer":
      collectClassStrings(node.expression, out);
      break;
    case "TemplateLiteral":
      for (const quasi of node.quasis) out.push(quasi.value.cooked ?? "");
      for (const expression of node.expressions)
        collectClassStrings(expression, out);
      break;
    case "CallExpression":
      for (const argument of node.arguments) collectClassStrings(argument, out);
      break;
    case "ArrayExpression":
      for (const element of node.elements) collectClassStrings(element, out);
      break;
    case "ConditionalExpression":
      collectClassStrings(node.consequent, out);
      collectClassStrings(node.alternate, out);
      break;
    case "LogicalExpression":
      collectClassStrings(node.left, out);
      collectClassStrings(node.right, out);
      break;
    default:
      break;
  }
  return out;
}

const noUppercaseClass = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Ban Tailwind uppercase / sustained uppercase styling in className.",
    },
    schema: [],
    messages: {
      uppercase:
        'Do not use the "uppercase" class. Aura product copy stays sentence case.',
    },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name?.name !== "className" || !node.value) return;
        const chunks = collectClassStrings(node.value, []);
        const text = chunks.join(" ");
        if (!UPPERCASE_TOKEN.test(` ${text} `)) return;
        context.report({ node, messageId: "uppercase" });
      },
    };
  },
};

const DISPLAY_TEXT = /\btext-(?:xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)\b/;

const noDisplayTextUtility = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Ban Tailwind text-xl+ on primary copy; use fluid h1–h6 / .h1–.h6 / .p.",
    },
    schema: [],
    messages: {
      displayText:
        'Do not use "{{token}}" for primary type. Use h1–h6, .h1–.h6, or .p (fluid clamp scale). text-sm / text-xs stay allowed for utility meta.',
    },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name?.name !== "className" || !node.value) return;
        const text = collectClassStrings(node.value, []).join(" ");
        const match = DISPLAY_TEXT.exec(text);
        if (!match) return;
        context.report({
          node,
          messageId: "displayText",
          data: { token: match[0] },
        });
      },
    };
  },
};

function jsxName(name) {
  if (!name) return "";
  if (name.type === "JSXIdentifier") return name.name;
  if (name.type === "JSXMemberExpression") return jsxName(name.property);
  if (name.type === "JSXNamespacedName") return name.name.name;
  return "";
}

const ICON_NAME = /.+Icon$/;
const SIZE_PROPS = new Set(["size", "width", "height"]);

const noIconSizeProps = {
  meta: {
    type: "problem",
    docs: {
      description:
        'Icons use className="icon" (optionally with h1–h6). No size/width/height props.',
    },
    schema: [],
    messages: {
      iconSize:
        'Do not pass {{prop}} on <{{name}}>. Use className="icon" (and typography classes) instead.',
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const name = jsxName(node.name);
        if (!ICON_NAME.test(name)) return;
        for (const attribute of node.attributes) {
          if (attribute.type !== "JSXAttribute") continue;
          const prop = attribute.name?.name;
          if (!SIZE_PROPS.has(prop)) continue;
          context.report({
            node: attribute,
            messageId: "iconSize",
            data: { prop, name },
          });
        }
      },
    };
  },
};

export const agentPolicyPlugin = {
  meta: { name: "agent-policy" },
  rules: {
    "no-banned-validators": noBannedValidators,
    "no-uppercase-class": noUppercaseClass,
    "no-display-text-utility": noDisplayTextUtility,
    "no-icon-size-props": noIconSizeProps,
  },
};

/**
 * @returns {import("eslint").Linter.Config[]}
 */
export function createAgentPolicyLintConfig() {
  return [
    {
      files: ["**/*.{js,jsx,ts,tsx}"],
      plugins: { "agent-policy": agentPolicyPlugin },
      rules: {
        "agent-policy/no-banned-validators": "error",
        "agent-policy/no-uppercase-class": "error",
        "agent-policy/no-display-text-utility": "error",
        "agent-policy/no-icon-size-props": "error",
        "no-warning-comments": [
          "error",
          { terms: ["todo", "fixme", "hack"], location: "start" },
        ],
      },
    },
    {
      files: [
        "components/ui/**",
        "packages/registry/registry/default/components/**",
        "apps/www/components/ui/**",
        "apps/www/components/Editor/**",
      ],
      rules: {
        "agent-policy/no-display-text-utility": "off",
        "agent-policy/no-icon-size-props": "off",
      },
    },
    {
      files: ["source.config.ts", "apps/www/source.config.ts"],
      rules: {
        "agent-policy/no-banned-validators": "off",
      },
    },
  ];
}
