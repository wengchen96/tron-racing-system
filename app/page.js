'use client'

import { useMemo, useState } from 'react'

const mockResults = [
  [5,1,2,3,4,6,7,8,9,10],
  [7,3,1,5,2,4,6,8,9,10],
  [1,2,3,4,5,6,7,8,9,10],
  [9,5,4,3,2,1,6,7,8,10],
  [4,8,2,1,3,5,6,7,9,10],
]

const strategyTitles = [
  '策略一',
  '策略二',
  '策略三',
  '策略四',
  '策略五',
  '策略六',
  '策略七',
  '策略八'
]

function normalizeInput(value) {
  if (value === '0') return 10
  return Number(value)
}

export default function Home() {
  const [strategies, setStrategies] = useState({
    0: ['1','2','3','4','5','6'],
    1: ['3','4','5','6','7','8'],
    2: ['1','0','2','3','4','5'],
    3: ['5','6','7','8','9','0'],
    4: ['1','2','3','4','5','6'],
    5: ['7','8','9','0','1','2'],
    6: ['3','4','5','6','7','8'],
    7: ['1','2','3','4','5','6']
  })

  const resultMap = useMemo(() => {
    return strategyTitles.map((_, strategyIndex) => {
      let missCount = 0

      return mockResults.map((row) => {
        const targets = strategies[strategyIndex] || []

        const hit = targets.some((target) => {
          const targetNumber = normalizeInput(target)
          return row.includes(targetNumber)
        })

        if (hit) {
          missCount = 0
          return '中'
        }

        missCount += 1
        return String(missCount)
      })
    })
  }, [strategies])

  const updateNumber = (strategyIndex, inputIndex, value) => {
    if (!/^\d?$/.test(value)) return

    setStrategies((prev) => ({
      ...prev,
      [strategyIndex]: prev[strategyIndex].map((n, i) =>
        i === inputIndex ? value : n
      )
    }))
  }

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-yellow-400 mb-6">
          波場賽車策略系統
        </h1>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {strategyTitles.map((title, strategyIndex) => (
            <div
              key={strategyIndex}
              className="bg-zinc-900 rounded-3xl p-4 border border-zinc-800"
            >
              <h2 className="text-2xl font-bold text-yellow-400 mb-4">
                {title}
              </h2>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {strategies[strategyIndex].map((num, inputIndex) => (
                  <input
                    key={inputIndex}
                    value={num}
                    onChange={(e) =>
                      updateNumber(
                        strategyIndex,
                        inputIndex,
                        e.target.value
                      )
                    }
                    className="bg-yellow-300 text-black rounded-2xl text-center text-2xl font-black py-3"
                    maxLength={1}
                  />
                ))}
              </div>

              <div className="space-y-2">
                {mockResults.map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="bg-zinc-800 rounded-2xl p-3 flex items-center justify-between"
                  >
                    <div className="flex gap-1 flex-wrap">
                      {row.slice(0, 5).map((n, i) => (
                        <div
                          key={i}
                          className="bg-pink-500 w-8 h-8 rounded-lg flex items-center justify-center font-bold"
                        >
                          {n === 10 ? '0' : n}
                        </div>
                      ))}
                    </div>

                    <div>
                      {resultMap[strategyIndex][rowIndex] === '中' ? (
                        <div className="bg-green-500 px-4 py-2 rounded-xl font-bold">
                          中
                        </div>
                      ) : (
                        <div className="bg-red-500/20 text-red-400 px-4 py-2 rounded-xl font-bold">
                          {resultMap[strategyIndex][rowIndex]}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
