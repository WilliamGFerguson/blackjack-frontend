export const themesData: Record<string, Record<string, Record<string, string[]>>> = {
   default: {
      button: {
         default: ['text-neutral-900', 'from-neutral-400', 'hover:from-neutral-400', 'to-neutral-200', 'hover:to-neutral-100', 'border-neutral-500', 'active:border-neutral-400'],
         red: ['text-rose-100', 'from-rose-900', 'hover:from-rose-900', 'to-rose-600', 'hover:to-rose-500', 'border-rose-700', 'active:border-rose-600'],
         green: ['text-green-100', 'from-green-800', 'hover:from-green-800', 'to-green-500', 'hover:to-green-400', 'border-green-600', 'active:border-green-500'],
         blue: ['text-cyan-100', 'from-cyan-700', 'hover:from-cyan-700', 'to-cyan-400', 'hover:to-cyan-300', 'border-cyan-500', 'active:border-cyan-400'],
      }
   },
   darkLuxe: {
      button: {
         default: ['text-amber-100', 'from-neutral-900', 'hover:from-neutral-900', 'to-neutral-800', 'hover:to-neutral-700', 'border-amber-500', 'active:border-amber-400'],
         red: ['text-amber-100', 'from-red-900', 'hover:from-red-900', 'to-red-800', 'hover:to-red-700', 'border-amber-500', 'active:border-amber-400'],
         green: ['text-amber-100', 'from-green-900', 'hover:from-green-900', 'to-green-800', 'hover:to-green-700', 'border-amber-500', 'active:border-amber-400', 'shadow-inset-green'],
         blue: ['text-amber-100', 'from-blue-900', 'hover:from-blue-900', 'to-blue-800', 'hover:to-blue-700', 'border-amber-500', 'active:border-amber-400'],
      }
   }
}