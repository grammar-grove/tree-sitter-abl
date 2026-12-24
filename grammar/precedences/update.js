// References: UPDATE statement.
export default ($) => [
  // Purpose: prefer UPDATE fields over function-call reduction and bare records.
  // Example: UPDATE Grower WITH FRAME f.
  // Reference: UPDATE statement field and record forms.
  [$.__update_field_target, $.function_call, $._set_update_record_body],
];
