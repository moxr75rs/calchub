import { useState, useCallback, useEffect } from 'react'
import { Calculator } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function ScientificCalculator({ calculator }: Props) {
  const [display, setDisplay] = useState('0')
  const [prevValue, setPrevValue] = useState<number | null>(null)
  const [operator, setOperator] = useState<string | null>(null)
  const [waiting, setWaiting] = useState(false)
  const [mode, setMode] = useState<'deg' | 'rad'>('deg')

  const toRad = (deg: number) => mode === 'deg' ? deg * Math.PI / 180 : deg

  const inputNumber = useCallback((num: string) => {
    if (waiting) {
      setDisplay(num)
      setWaiting(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }, [display, waiting])

  const inputDecimal = useCallback(() => {
    if (waiting) {
      setDisplay('0.')
      setWaiting(false)
      return
    }
    if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }, [display, waiting])

  const clear = useCallback(() => {
    setDisplay('0')
    setPrevValue(null)
    setOperator(null)
    setWaiting(false)
  }, [])

  const backspace = useCallback(() => {
    if (waiting) {
      clear()
      return
    }
    setDisplay(display.length === 1 ? '0' : display.slice(0, -1))
  }, [display, waiting, clear])

  const performOperation = useCallback((op: string) => {
    const current = parseFloat(display)

    if (op === 'sin' || op === 'cos' || op === 'tan' || op === 'log' || op === 'ln' || op === 'sqrt' || op === '1/x' || op === 'x²' || op === 'x³' || op === 'n!') {
      let result = 0
      switch (op) {
        case 'sin': result = Math.sin(toRad(current)); break
        case 'cos': result = Math.cos(toRad(current)); break
        case 'tan': result = Math.tan(toRad(current)); break
        case 'log': result = Math.log10(current); break
        case 'ln': result = Math.log(current); break
        case 'sqrt': result = Math.sqrt(current); break
        case '1/x': result = 1 / current; break
        case 'x²': result = current * current; break
        case 'x³': result = current * current * current; break
        case 'n!':
          result = 1
          for (let i = 2; i <= Math.floor(current); i++) result *= i
          break
      }
      setDisplay(String(result).slice(0, 14))
      setWaiting(true)
      return
    }

    if (op === '=') {
      if (prevValue !== null && operator) {
        const currentVal = parseFloat(display)
        let result = 0
        switch (operator) {
          case '+': result = prevValue + currentVal; break
          case '-': result = prevValue - currentVal; break
          case '×': result = prevValue * currentVal; break
          case '÷': result = prevValue / currentVal; break
          case 'xʸ': result = Math.pow(prevValue, currentVal); break
        }
        setDisplay(String(result).slice(0, 14))
        setPrevValue(null)
        setOperator(null)
        setWaiting(true)
      }
      return
    }

    if (op === '±') {
      setDisplay(String(-parseFloat(display)))
      return
    }

    setPrevValue(parseFloat(display))
    setOperator(op)
    setWaiting(true)
  }, [display, prevValue, operator, mode])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') inputNumber(e.key)
      if (e.key === '.') inputDecimal()
      if (e.key === 'Enter' || e.key === '=') performOperation('=')
      if (e.key === 'Backspace') backspace()
      if (e.key === 'Escape') clear()
      if (e.key === '+') performOperation('+')
      if (e.key === '-') performOperation('-')
      if (e.key === '*') performOperation('×')
      if (e.key === '/') { e.preventDefault(); performOperation('÷') }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [inputNumber, inputDecimal, performOperation, backspace, clear])

  const btn = (label: string, onClick: () => void, className = '', span = '') => (
    <button onClick={onClick}
      className={`px-2 py-3 rounded-lg text-sm font-medium transition-all active:scale-95 ${span} ${className}`}>
      {label}
    </button>
  )

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Calculator className="w-5 h-5 text-[#4f46e5]" />
          <span className="text-sm text-[#888888]">{calculator.name}</span>
          <div className="ml-auto flex gap-1">
            <button onClick={() => setMode('deg')} className={`px-2 py-1 text-xs rounded ${mode === 'deg' ? 'bg-[#4f46e5] text-white' : 'text-[#888888]'}`}>Deg</button>
            <button onClick={() => setMode('rad')} className={`px-2 py-1 text-xs rounded ${mode === 'rad' ? 'bg-[#4f46e5] text-white' : 'text-[#888888]'}`}>Rad</button>
          </div>
        </div>

        {/* Display */}
        <div className="bg-[#0a0a0a] border border-[#222] rounded-xl p-4 mb-4 text-right">
          <p className="mono text-xs text-[#888888] h-4">{prevValue !== null ? `${prevValue} ${operator || ''}` : ''}</p>
          <p className="mono text-3xl text-[#f0f0f0] overflow-hidden">{display}</p>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-5 gap-2">
          {btn('sin', () => performOperation('sin'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('cos', () => performOperation('cos'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('tan', () => performOperation('tan'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('log', () => performOperation('log'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('ln', () => performOperation('ln'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}

          {btn('x²', () => performOperation('x²'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('x³', () => performOperation('x³'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('xʸ', () => performOperation('xʸ'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('√', () => performOperation('sqrt'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('1/x', () => performOperation('1/x'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}

          {btn('AC', clear, 'bg-red-500/10 text-red-400 hover:bg-red-500/20')}
          {btn('DEL', backspace, 'bg-[#1a1a1a] text-[#888888] hover:bg-[#222]')}
          {btn('n!', () => performOperation('n!'), 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('÷', () => performOperation('÷'), 'bg-[#4f46e5]/10 text-[#4f46e5] hover:bg-[#4f46e5]/20')}
          {btn('×', () => performOperation('×'), 'bg-[#4f46e5]/10 text-[#4f46e5] hover:bg-[#4f46e5]/20')}

          {btn('7', () => inputNumber('7'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('8', () => inputNumber('8'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('9', () => inputNumber('9'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('-', () => performOperation('-'), 'bg-[#4f46e5]/10 text-[#4f46e5] hover:bg-[#4f46e5]/20')}
          {btn('+', () => performOperation('+'), 'bg-[#4f46e5]/10 text-[#4f46e5] hover:bg-[#4f46e5]/20')}

          {btn('4', () => inputNumber('4'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('5', () => inputNumber('5'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('6', () => inputNumber('6'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('π', () => { setDisplay(String(Math.PI).slice(0, 14)); setWaiting(true) }, 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}
          {btn('e', () => { setDisplay(String(Math.E).slice(0, 14)); setWaiting(true) }, 'bg-[#1a1a1a] text-[#06b6d4] hover:bg-[#222]')}

          {btn('1', () => inputNumber('1'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('2', () => inputNumber('2'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('3', () => inputNumber('3'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('±', () => performOperation('±'), 'bg-[#1a1a1a] text-[#888888] hover:bg-[#222]')}
          {btn('=', () => performOperation('='), 'bg-[#4f46e5] text-white hover:bg-[#4338ca]', 'row-span-2')}

          {btn('0', () => inputNumber('0'), 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]', 'col-span-2')}
          {btn('.', inputDecimal, 'bg-[#1a1a1a] text-[#f0f0f0] hover:bg-[#222]')}
          {btn('%', () => setDisplay(String(parseFloat(display) / 100)), 'bg-[#1a1a1a] text-[#888888] hover:bg-[#222]')}
        </div>
      </div>
    </div>
  )
}
