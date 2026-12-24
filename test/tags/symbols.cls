CLASS Demo.Sample INHERITS Demo.Base IMPLEMENTS Demo.Contract:
//         ^ definition.class
//                              ^ reference.class
//                                                   ^ reference.implementation
  DEFINE PUBLIC PROPERTY Name AS CHARACTER NO-UNDO GET. SET.
//                       ^ definition.field
  CONSTRUCTOR PUBLIC Sample():
//                   ^ definition.constructor
  END CONSTRUCTOR.
  METHOD PUBLIC VOID Execute():
//                   ^ definition.method
    service:Address:Save().
//                  ^ reference.call
    RUN jobs/report.p.
//      ^ reference.call
  END METHOD.
END CLASS.
INTERFACE Demo.Printable INHERITS Demo.Readable:
//             ^ definition.interface
//                                     ^ reference.interface
END INTERFACE.
ENUM Demo.Shade:
//        ^ definition.enum
  DEFINE ENUM Dark Light.
//            ^ definition.constant
//                 ^ definition.constant
END ENUM.
