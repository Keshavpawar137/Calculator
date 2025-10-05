
export enum ActionType {
  ADD_DIGIT = 'add-digit',
  CHOOSE_OPERATION = 'choose-operation',
  CLEAR = 'clear',
  DELETE_DIGIT = 'delete-digit',
  EVALUATE = 'evaluate',
}

export interface State {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: string | null;
  overwrite?: boolean;
}

export type Action =
  | { type: ActionType.ADD_DIGIT; payload: { digit: string } }
  | { type: ActionType.CHOOSE_OPERATION; payload: { operation: string } }
  | { type: ActionType.CLEAR }
  | { type: ActionType.DELETE_DIGIT }
  | { type: ActionType.EVALUATE };
