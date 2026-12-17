module.exports = { meta: { name: "cr07" }, rules: { marker: { create(context) { return { Program(node) { context.report({ node, message: "CR07OXLINT20261217" }); } }; } } } };
