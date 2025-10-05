
import React, { useReducer } from 'react';
import { ActionType, State, Action } from '../types';
import CalculatorButton from './CalculatorButton';
import Display from './Display';

const INTEGER_FORMATTER = new Intl.NumberFormat('en-us', {
  maximumFractionDigits: 0,
});

function formatOperand(operand: string | null): string {
  if (operand == null) return '';
  const [integer, decimal] = operand.split('.');
  if (decimal == null) return INTEGER_FORMATTER.format(parseInt(integer, 10));
  return `${INTEGER_FORMATTER.format(parseInt(integer, 10))}.${decimal}`;
}

function evaluate({ currentOperand, previousOperand, operation }: State): string {
  const prev = parseFloat(previousOperand || '0');
  const current = parseFloat(currentOperand || '0');
  if (isNaN(prev) || isNaN(current)) return '';
  let computation = 0;
  switch (operation) {
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case '×':
      computation = prev * current;
      break;
    case '÷':
      if (current === 0) return 'Error';
      computation = prev / current;
      break;
    default:
      return '';
  }
  return computation.toString();
}

// Fix: Destructuring `payload` is unsafe because not all actions have it.
// Pass the whole `action` object and access `.payload` within the type-guarded cases.
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case ActionType.ADD_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: action.payload.digit,
          overwrite: false,
        };
      }
      if (action.payload.digit === '0' && state.currentOperand === '0') return state;
      if (action.payload.digit === '.' && state.currentOperand?.includes('.')) return state;
      return {
        ...state,
        currentOperand: `${state.currentOperand || ''}${action.payload.digit}`,
      };

    case ActionType.CHOOSE_OPERATION:
      if (state.currentOperand == null && state.previousOperand == null) {
        return state;
      }
      if (state.currentOperand == null) {
        return {
          ...state,
          operation: action.payload.operation,
        };
      }
      if (state.previousOperand == null) {
        return {
          ...state,
          operation: action.payload.operation,
          previousOperand: state.currentOperand,
          currentOperand: null,
        };
      }
      return {
        ...state,
        previousOperand: evaluate(state),
        operation: action.payload.operation,
        currentOperand: null,
      };

    case ActionType.CLEAR:
      return {
        currentOperand: null,
        previousOperand: null,
        operation: null,
      };

    case ActionType.DELETE_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          overwrite: false,
          currentOperand: null,
        };
      }
      if (state.currentOperand == null) return state;
      if (state.currentOperand.length === 1) {
        return { ...state, currentOperand: null };
      }
      return {
        ...state,
        currentOperand: state.currentOperand.slice(0, -1),
      };

    case ActionType.EVALUATE:
      if (
        state.operation == null ||
        state.currentOperand == null ||
        state.previousOperand == null
      ) {
        return state;
      }
      const result = evaluate(state);
      if (result === 'Error') {
          return {
              ...state,
              overwrite: true,
              previousOperand: null,
              operation: null,
              currentOperand: 'Error'
          }
      }
      return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        currentOperand: result,
      };
    
    default:
        return state;
  }
}

const Calculator: React.FC = () => {
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(reducer, {
      currentOperand: null,
      previousOperand: null,
      operation: null,
  });

  return (
    <div className="bg-slate-900/70 backdrop-blur-sm rounded-3xl shadow-2xl shadow-cyan-500/10 overflow-hidden border border-slate-700">
        <Display
            previousOperand={formatOperand(previousOperand)}
            operation={operation}
            currentOperand={formatOperand(currentOperand)}
        />
        <div className="grid grid-cols-4 gap-px bg-slate-700">
            <CalculatorButton label="AC" onClick={() => dispatch({ type: ActionType.CLEAR })} className="col-span-2 bg-slate-800 hover:bg-slate-700 text-cyan-400" />
            <CalculatorButton label="DEL" onClick={() => dispatch({ type: ActionType.DELETE_DIGIT })} className="bg-slate-800 hover:bg-slate-700 text-cyan-400" />
            <CalculatorButton label="÷" onClick={() => dispatch({ type: ActionType.CHOOSE_OPERATION, payload: { operation: '÷' } })} operation />
            
            <CalculatorButton label="7" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '7' } })} />
            <CalculatorButton label="8" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '8' } })} />
            <CalculatorButton label="9" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '9' } })} />
            <CalculatorButton label="×" onClick={() => dispatch({ type: ActionType.CHOOSE_OPERATION, payload: { operation: '×' } })} operation />
            
            <CalculatorButton label="4" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '4' } })} />
            <CalculatorButton label="5" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '5' } })} />
            <CalculatorButton label="6" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '6' } })} />
            <CalculatorButton label="-" onClick={() => dispatch({ type: ActionType.CHOOSE_OPERATION, payload: { operation: '-' } })} operation />
            
            <CalculatorButton label="1" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '1' } })} />
            <CalculatorButton label="2" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '2' } })} />
            <CalculatorButton label="3" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '3' } })} />
            <CalculatorButton label="+" onClick={() => dispatch({ type: ActionType.CHOOSE_OPERATION, payload: { operation: '+' } })} operation />

            <CalculatorButton label="0" onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '0' } })} className="col-span-2" />
            <CalculatorButton label="." onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: '.' } })} />
            <CalculatorButton label="=" onClick={() => dispatch({ type: ActionType.EVALUATE })} className="bg-cyan-600 hover:bg-cyan-500 text-white" />
        </div>
    </div>
  );
};

export default Calculator;
