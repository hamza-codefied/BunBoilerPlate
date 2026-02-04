import { forwardRef, useState, useRef, useEffect, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@utils/cn';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  type?: 'text' | 'number' | 'password' | 'textarea';
  codeType?: 'numeric' | 'alphanumeric';
  codeLength?: number;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  ({ className, type = 'text', codeType, codeLength, error, ...props }, ref) => {
    const [codeValues, setCodeValues] = useState<string[]>(() => 
      codeLength ? Array(codeLength).fill('') : []
    );
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
      if (codeLength && inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    }, [codeLength]);

    const handleCodeChange = (index: number, value: string) => {
      if (!codeLength) return;

      const pattern = codeType === 'numeric' ? /^\d*$/ : /^[a-zA-Z0-9]*$/;
      if (!pattern.test(value)) return;

      const newValues = [...codeValues];
      newValues[index] = value.slice(-1);
      setCodeValues(newValues);

      if (value && index < codeLength - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    };

    const handleCodeKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace' && !codeValues[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    };

    const handleCodePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text').slice(0, codeLength || 0);
      const pattern = codeType === 'numeric' ? /^\d*$/ : /^[a-zA-Z0-9]*$/;
      
      if (!pattern.test(pastedData)) return;

      const newValues = pastedData.split('').slice(0, codeLength);
      while (newValues.length < (codeLength || 0)) {
        newValues.push('');
      }
      setCodeValues(newValues);

      const nextIndex = Math.min(pastedData.length, (codeLength || 0) - 1);
      inputRefs.current[nextIndex]?.focus();
    };

    if (codeLength && codeType) {
      return (
        <div className="flex gap-2">
          {codeValues.map((value, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
                if (index === 0 && ref) {
                  if (typeof ref === 'function') {
                    ref(el);
                  } else {
                    ref.current = el;
                  }
                }
              }}
              type="text"
              inputMode={codeType === 'numeric' ? 'numeric' : 'text'}
              maxLength={1}
              value={value}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleCodeKeyDown(index, e)}
              onPaste={handleCodePaste}
              className={cn(
                'w-12 h-12 text-center text-lg font-semibold border rounded-md',
                'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600',
                'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100',
                className
              )}
            />
          ))}
        </div>
      );
    }

    if (type === 'textarea') {
      return (
        <textarea
          ref={ref as React.Ref<HTMLTextAreaElement>}
          className={cn(
            'w-full px-3 py-2 border rounded-md',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
            error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600',
            'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100',
            'resize-none',
            className
          )}
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      );
    }

    return (
      <div className="w-full">
        <input
          ref={ref as React.Ref<HTMLInputElement>}
          type={type}
          className={cn(
            'w-full px-3 py-2 border rounded-md',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
            error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600',
            'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100',
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

