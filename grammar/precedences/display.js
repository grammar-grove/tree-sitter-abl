// References: DISPLAY statement.
export default ($) => [
  // Purpose: prefer record parsing over plain expressions.
  // Example: DISPLAY Grower EXCEPT Grower.Remarks WITH FRAME f2.
  [$.__display_items, $._expression],
  // Purpose: prefer browse form when WITH BROWSE is present.
  // Example: DISPLAY Grower EXCEPT Grower.Remarks WITH BROWSE b1.
  [$.__display_browse_body, $.__frame_identifier],
  // Purpose: treat fields as fields, not function calls.
  // Example: DISPLAY Grower.Surname.
  [$.__display_field, $.function_call],
  // Purpose: finish binary DISPLAY fields before considering an aggregate target.
  // Example: DISPLAY SeedLot.Packets * SeedLot.UnitCost LABEL "Worth".
  // Reference: DISPLAY statement expression field.
  [$.binary_expression, $.__display_aggregate_primary_expression],
  // Purpose: SKIP/SPACE should win over function-call/expr parsing.
  // Example: DISPLAY SPACE(2) Grower.Surname SKIP(1) Grower.Village.
  ["display_skip", $.function_call],
  [$._display_space_phrase, $.function_call],
  ["display_skip", $._expression],
  [$._display_space_phrase, $._expression],
  // Purpose: prefer field interpretation over record.
  // Example: DISPLAY Grower.Surname IN WINDOW hWin WITH FRAME f1.
  [$.__display_field, $._qualified_identifier],
  // Purpose: prefer widget-qualified syntax over a bare display record when IN follows.
  // Example: DISPLAY Grower.Surname IN FRAME f.
  // Reference: DISPLAY statement widget-qualified field.
  [$.widget_qualified_name, $.__display_items],
  // Purpose: prefer item SKIP over frame SKIP.
  // Example: DISPLAY dWeight LABEL "Weighed" SKIP dVolume.
  ["display_skip", "frame_skip"],
  // Purpose: prefer WITH frame phrase over treating WITH as a field identifier.
  // Example: DISPLAY menu WITH TITLE "...".
  [$.frame_phrase, $.__display_field],
  [$.frame_phrase, $.__display_items],
  [$.frame_phrase, $.identifier],
  // Purpose: treat MENU as identifier in display fields, not widget keyword.
  // Example: DISPLAY menu.
  ["display_menu_identifier", $._widgets],
];
