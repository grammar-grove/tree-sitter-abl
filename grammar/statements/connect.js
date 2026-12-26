export default ({ kw }) => ({
  connect_statement: ($) => seq($.__connect_prefix, $._no_error_terminator),
  __connect_prefix: ($) =>
    seq(
      $._kw_connect,
      optional(
        choice(
          seq(
            field("database", choice($._identifier_or_string_literal_value, $.function_call)),
            repeat($.__connect_option),
          ),
          seq($.__connect_parameter, repeat($.__connect_option)),
        ),
      ),
    ),
  // VALUE(expression) may stand for further options, after a database or a parameter.
  __connect_option: ($) =>
    choice($.__connect_parameter, seq($._kw_value, field("options", $.parenthesized_expression))),
  __connect_parameter: ($) =>
    prec.right(
      seq(
        "-",
        field("parameter", alias(token.immediate(/[A-Za-z0-9_]+/), $.identifier)),
        optional(field("value", choice($._identifier_or_string_literal_value, $.number_literal))),
      ),
    ),
});
