// References: PROMPT-FOR statement.
export default ($) => [
  // Purpose: prefer field list over record form when ambiguous.
  // Example: PROMPT-FOR Grower.Surname WITH FRAME f.
  [$.__prompt_for_field, $.__prompt_for_record_body],
  // Purpose: prefer field list when identifier collides with record form.
  // Example: PROMPT-FOR Grower WITH FRAME f.
  [$._qualified_identifier, $.__prompt_for_record_body],
];
