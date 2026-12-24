// References: RECORD phrase and AGGREGATE statement.
export default ($) => [
  // Purpose: after `FOR <name> WHERE`, prefer reducing as a record phrase option
  // in ambiguous `FOR EACH ... WHERE BY ...` style loops.
  // Example: FOR EACH grower WHERE BY grower.grower-num:
  [$.__aggregate_where_phrase, $.record_phrase],
];
