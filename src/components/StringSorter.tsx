'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { ArrowUpDown, Hash, Sparkles } from 'lucide-react'
import { uniqueCharCount } from '@/utils/uniqueCharCount'
import { sortByUniqueChars } from '@/utils/sortByUniqueChars'

export default function StringSorter() {
  const [inputValue, setInputValue] = useState('')
  const [sortedList, setSortedList] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSort = async () => {
    setIsProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 300))

    const arr = inputValue
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean)
    setSortedList(sortByUniqueChars(arr))
    setIsProcessing(false)
  }

  const handleClear = () => {
    setInputValue('')
    setSortedList([])
  }

  return (
    <div className='min-h-screen bg-background flex items-center justify-center p-4'>
      <div className='w-full max-w-4xl space-y-8'>
        <div className='text-center space-y-4 animate-fade-in-up'>
          <div className='flex items-center justify-center gap-3 mb-6'>
            <div className='p-3 rounded-xl bg-primary/10 border border-primary/20'>
              <ArrowUpDown className='w-8 h-8 text-primary' />
            </div>
            <div>
              <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-balance bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent'>
                Сортировщик строк
              </h1>
            </div>
          </div>
          <p className='text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed'>
            Введите строки построчно, и они будут отсортированы по количеству
            уникальных символов. Отлично подходит для анализа текстовых шаблонов
            и разнообразия символов.
          </p>
        </div>

        <div className='grid lg:grid-cols-2 gap-8'>
          <Card
            className='border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up'
            style={{ animationDelay: '0.1s' }}
          >
            <CardHeader className='pb-4'>
              <CardTitle className='flex items-center gap-2 text-lg sm:text-xl md:text-2xl'>
                <Hash className='w-5 h-5 text-primary' />
                Ввод строк
              </CardTitle>
              <p className='text-xs sm:text-sm md:text-base text-muted-foreground'>
                Введите каждую строку с новой строки
              </p>
            </CardHeader>
            <CardContent className='space-y-4'>
              <Textarea
                className='min-h-[200px] resize-none bg-muted/30 border-border/50 focus:border-primary/50 transition-colors font-mono text-sm leading-relaxed'
                placeholder='Введите строки'
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
              />
              <div className='flex flex-col sm:flex-row gap-2'>
                <Button
                  onClick={handleSort}
                  disabled={!inputValue.trim() || isProcessing}
                  className='flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium'
                >
                  {isProcessing ? (
                    <>
                      <div className='w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2' />
                      Обработка...
                    </>
                  ) : (
                    <>
                      <Sparkles className='w-4 h-4 mr-2' />
                      Отсортировать строки
                    </>
                  )}
                </Button>
                <Button
                  variant='outline'
                  onClick={handleClear}
                  disabled={!inputValue && sortedList.length === 0}
                  className='border-border/50 hover:bg-muted/50 bg-transparent'
                >
                  Очистить
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card
            className='border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up'
            style={{ animationDelay: '0.2s' }}
          >
            <CardHeader className='pb-4'>
              <CardTitle className='flex items-center gap-2 text-lg sm:text-xl md:text-2xl'>
                <ArrowUpDown className='w-5 h-5 text-primary' />
                Результаты сортировки
                {sortedList.length > 0 && (
                  <Badge variant='secondary' className='ml-auto'>
                    {sortedList.length} строк
                  </Badge>
                )}
              </CardTitle>
              <p className='text-xs sm:text-sm md:text-base text-muted-foreground'>
                Упорядочено по количеству уникальных символов (по возрастанию)
              </p>
            </CardHeader>
            <CardContent>
              {sortedList.length > 0 ? (
                <div className='space-y-3 max-h-[200px] overflow-y-auto pr-2'>
                  {sortedList.map((item, idx) => (
                    <div
                      key={idx}
                      className='flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/30 hover:bg-muted/50 transition-colors animate-slide-in'
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      <span className='font-mono text-xs sm:text-sm md:text-base flex-1 mr-3 break-all'>
                        {item}
                      </span>
                      <Badge
                        variant='outline'
                        className='shrink-0 bg-primary/10 text-primary border-primary/20 font-mono text-xs sm:text-sm'
                      >
                        {uniqueCharCount(item)} символ.
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className='text-center py-12 text-muted-foreground'>
                  <ArrowUpDown className='w-12 h-12 mx-auto mb-4 opacity-50' />
                  <p className='text-base sm:text-lg font-medium mb-2'>
                    Пока нет результатов
                  </p>
                  <p className='text-xs sm:text-sm md:text-base'>
                    Введите строки и нажмите «Отсортировать строки», чтобы
                    увидеть результат
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
