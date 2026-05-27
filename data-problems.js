/* ===========================
   Data — Coding Problems
   =========================== */
const DataProblems = {
  problems: [
    {
      id: 'prob-1',
      title: 'عكس النص',
      level: 'Easy',
      tags: ['String', 'Array'],
      desc: 'اكتب دالة بتاخد string وبترجع عكسها. مثال: "أهلاً" ← "ًلهأ"',
      examples: [
        { input: '"hello"', output: '"olleh"' },
        { input: '"مصر"', output: '"رصم"' }
      ],
      solutions: {
        beginner: {
          mindset: 'مبتدئ: فكر بالبساطة',
          explain: 'نحول الـ string لـ array ونعكسها ونرجعها string تاني.',
          code: `function reverseString(str) {\n  // حوّل لـ array، اعكس، ارجع لـ string\n  return str.split('').reverse().join('');\n}\n\nconsole.log(reverseString("hello")); // "olleh"`,
          lang: 'javascript'
        },
        junior: {
          mindset: 'جونيور: فكر بالـ Loop',
          explain: 'نبني الـ string المعكوسة حرف حرف بـ loop.',
          code: `function reverseString(str) {\n  let reversed = '';\n  for (let i = str.length - 1; i >= 0; i--) {\n    reversed += str[i];\n  }\n  return reversed;\n}\n\nconsole.log(reverseString("hello")); // "olleh"`,
          lang: 'javascript'
        },
        senior: {
          mindset: 'سينيور: فكر بالـ Performance والـ Edge Cases',
          explain: 'نستخدم reduce أو نحسب الـ Edge Cases زي الـ Unicode characters.',
          code: `// Handle Unicode properly (Emoji, Arabic, etc.)\nfunction reverseString(str) {\n  // [...str] handles Unicode correctly unlike split('')\n  return [...str].reduce((acc, char) => char + acc, '');\n}\n\n// Or using Intl.Segmenter for full Unicode support\nfunction reverseStringPro(str) {\n  const segmenter = new Intl.Segmenter();\n  const segments = [...segmenter.segment(str)];\n  return segments.reverse().map(s => s.segment).join('');\n}\n\nconsole.log(reverseString("hello 👋")); // "👋 olleh"`,
          lang: 'javascript'
        }
      }
    },
    {
      id: 'prob-2',
      title: 'فحص البالاندروم',
      level: 'Easy',
      tags: ['String'],
      desc: 'اكتب دالة تفحص لو الـ string بتتقرأ بنفس الطريقة من اليمين لليسار ومن اليسار لليمين. (Palindrome)',
      examples: [
        { input: '"level"', output: 'true' },
        { input: '"hello"', output: 'false' },
        { input: '"racecar"', output: 'true' }
      ],
      solutions: {
        beginner: {
          mindset: 'مبتدئ: قارن مع العكس',
          explain: 'اعكس الـ string وقارنها بالأصلية.',
          code: `function isPalindrome(str) {\n  const reversed = str.split('').reverse().join('');\n  return str === reversed;\n}\n\nconsole.log(isPalindrome("level"));   // true\nconsole.log(isPalindrome("hello"));   // false`,
          lang: 'javascript'
        },
        junior: {
          mindset: 'جونيور: Two Pointers',
          explain: 'نقارن من الأطراف للمركز بدون ما نعمل نسخة جديدة.',
          code: `function isPalindrome(str) {\n  let left = 0;\n  let right = str.length - 1;\n  \n  while (left < right) {\n    if (str[left] !== str[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}\n\n// أفضل في الـ Memory (O(1) space)`,
          lang: 'javascript'
        },
        senior: {
          mindset: 'سينيور: Handle Edge Cases',
          explain: 'نتعامل مع الـ spaces والـ punctuation والـ case.',
          code: `function isPalindrome(str) {\n  // نظيف الـ string أول\n  const cleaned = str\n    .toLowerCase()\n    .replace(/[^a-z0-9\\u0600-\\u06FF]/g, '');\n  \n  // Two pointers\n  let l = 0, r = cleaned.length - 1;\n  while (l < r) {\n    if (cleaned[l++] !== cleaned[r--]) return false;\n  }\n  return true;\n}\n\nconsole.log(isPalindrome("A man, a plan, a canal: Panama")); // true\nconsole.log(isPalindrome("race a car")); // false`,
          lang: 'javascript'
        }
      }
    },
    {
      id: 'prob-3',
      title: 'إيجاد الأعداد الفردية',
      level: 'Easy',
      tags: ['Array', 'Bitwise'],
      desc: 'عندك array فيها كل الأرقام ظاهرين مرتين إلا رقم واحد. ايجد الرقم اللي ظاهر مرة واحدة بس.',
      examples: [
        { input: '[2, 2, 1]', output: '1' },
        { input: '[4, 1, 2, 1, 2]', output: '4' }
      ],
      solutions: {
        beginner: {
          mindset: 'مبتدئ: استخدم Object لعد التكرارات',
          explain: 'نعد كل رقم كم مرة اتكرر وبعدين نلاقي اللي مرة واحدة.',
          code: `function singleNumber(nums) {\n  const count = {};\n  \n  for (const num of nums) {\n    count[num] = (count[num] || 0) + 1;\n  }\n  \n  for (const [num, c] of Object.entries(count)) {\n    if (c === 1) return Number(num);\n  }\n}\n\nconsole.log(singleNumber([4, 1, 2, 1, 2])); // 4`,
          lang: 'javascript'
        },
        junior: {
          mindset: 'جونيور: Set للتتبع',
          explain: 'نضيف للـ Set، لو موجود نشيله، اللي فاضل هو الجواب.',
          code: `function singleNumber(nums) {\n  const seen = new Set();\n  \n  for (const num of nums) {\n    if (seen.has(num)) {\n      seen.delete(num);\n    } else {\n      seen.add(num);\n    }\n  }\n  \n  return [...seen][0];\n}`,
          lang: 'javascript'
        },
        senior: {
          mindset: 'سينيور: XOR Bitwise — O(n) time, O(1) space',
          explain: 'XOR بين عدد ونفسه بيدي 0. XOR بين 0 وعدد بيدي العدد نفسه. فلو XOR كل الأرقام هيتبقى الوحيد.',
          code: `function singleNumber(nums) {\n  // XOR magic: a^a = 0, a^0 = a\n  // 4^1^2^1^2 = 4^(1^1)^(2^2) = 4^0^0 = 4\n  return nums.reduce((xor, num) => xor ^ num, 0);\n}\n\n// O(n) time, O(1) space — الحل الأمثل!\nconsole.log(singleNumber([4, 1, 2, 1, 2])); // 4`,
          lang: 'javascript'
        }
      }
    },
    {
      id: 'prob-4',
      title: 'flatten مصفوفة متداخلة',
      level: 'Medium',
      tags: ['Array', 'Recursion'],
      desc: 'اكتب دالة تحول array متداخلة (nested) لـ array مسطحة (flat) بدون ما تستخدم Array.flat().',
      examples: [
        { input: '[[1, 2], [3, [4, 5]]]', output: '[1, 2, 3, 4, 5]' },
        { input: '[1, [2, [3, [4]]]]', output: '[1, 2, 3, 4]' }
      ],
      solutions: {
        beginner: {
          mindset: 'مبتدئ: JSON trick',
          explain: 'نحول للـ string ونشيل الأقواس ونرجع للـ array.',
          code: `function flattenArray(arr) {\n  return JSON.stringify(arr)\n    .replace(/\\[|\\]/g, '')\n    .split(',')\n    .map(Number);\n}\n\n// تنبيه: بيشتغل بس مع numbers`,
          lang: 'javascript'
        },
        junior: {
          mindset: 'جونيور: Recursion',
          explain: 'ندور في كل عنصر، لو array نكمل، لو مش array نضيفه.',
          code: `function flattenArray(arr) {\n  const result = [];\n  \n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      result.push(...flattenArray(item)); // Recursion!\n    } else {\n      result.push(item);\n    }\n  }\n  \n  return result;\n}\n\nconsole.log(flattenArray([[1,2],[3,[4,5]]])); // [1,2,3,4,5]`,
          lang: 'javascript'
        },
        senior: {
          mindset: 'سينيور: Generator + Stack (بدون Recursion لتجنب Stack Overflow)',
          explain: 'نستخدم Generator أو Stack عشان نتجنب الـ Stack Overflow مع الـ arrays الضخمة.',
          code: `// Stack approach - لا recursion، آمنة مع arrays عميقة\nfunction flattenArray(arr) {\n  const stack = [...arr];\n  const result = [];\n  \n  while (stack.length) {\n    const item = stack.pop();\n    if (Array.isArray(item)) {\n      stack.push(...item);\n    } else {\n      result.unshift(item);\n    }\n  }\n  \n  return result;\n}\n\n// أو باستخدام Generator (أنيق جداً)\nfunction* flatten(arr) {\n  for (const item of arr) {\n    if (Array.isArray(item)) yield* flatten(item);\n    else yield item;\n  }\n}\n\nconsole.log([...flatten([[1,2],[3,[4,[5]]]])]); // [1,2,3,4,5]`,
          lang: 'javascript'
        }
      }
    },
    {
      id: 'prob-5',
      title: 'مجموعة من رقمين',
      level: 'Medium',
      tags: ['Array', 'HashMap'],
      desc: 'عندك array من أرقام وعندك target. لاقي اتنين أرقام مجموعهم يساوي الـ target وارجع indices بتاعتهم.',
      examples: [
        { input: 'nums=[2,7,11,15], target=9', output: '[0,1]' },
        { input: 'nums=[3,2,4], target=6', output: '[1,2]' }
      ],
      solutions: {
        beginner: {
          mindset: 'مبتدئ: Brute Force',
          explain: 'نجرب كل الأزواج الممكنة.',
          code: `function twoSum(nums, target) {\n  for (let i = 0; i < nums.length; i++) {\n    for (let j = i + 1; j < nums.length; j++) {\n      if (nums[i] + nums[j] === target) {\n        return [i, j];\n      }\n    }\n  }\n}\n\n// O(n²) time — مش مثالي بس بيشتغل`,
          lang: 'javascript'
        },
        junior: {
          mindset: 'جونيور: HashMap (O(n))',
          explain: 'نخزن كل رقم في Map ونفحص هل complement موجود.',
          code: `function twoSum(nums, target) {\n  const map = new Map(); // { value: index }\n  \n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    \n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    \n    map.set(nums[i], i);\n  }\n}\n\n// O(n) time, O(n) space\nconsole.log(twoSum([2,7,11,15], 9)); // [0,1]`,
          lang: 'javascript'
        },
        senior: {
          mindset: 'سينيور: Two Pointers (لو الـ array مرتبة)',
          explain: 'لو الـ array مرتبة نستخدم Two Pointers بـ O(1) space.',
          code: `// لو محتاجين نرجع القيم مش الـ indices، والـ array مرتبة:\nfunction twoSumSorted(nums, target) {\n  let left = 0;\n  let right = nums.length - 1;\n  \n  while (left < right) {\n    const sum = nums[left] + nums[right];\n    if (sum === target) return [left, right];\n    if (sum < target) left++;\n    else right--;\n  }\n  return null;\n}\n\n// للـ unsorted: استخدم HashMap السابقة — O(n) time O(n) space`,
          lang: 'javascript'
        }
      }
    },
    {
      id: 'prob-6',
      title: 'أطول سلسلة بدون تكرار',
      level: 'Medium',
      tags: ['String', 'Sliding Window'],
      desc: 'اوجد طول أطول substring مافيهاش حروف متكررة.',
      examples: [
        { input: '"abcabcbb"', output: '3 (abc)' },
        { input: '"bbbbb"', output: '1 (b)' }
      ],
      solutions: {
        beginner: {
          mindset: 'مبتدئ: Brute Force',
          explain: 'نجرب كل الـ substrings ونلاقي الأطول.',
          code: `function lengthOfLongestSubstring(s) {\n  let max = 0;\n  \n  for (let i = 0; i < s.length; i++) {\n    const seen = new Set();\n    for (let j = i; j < s.length; j++) {\n      if (seen.has(s[j])) break;\n      seen.add(s[j]);\n      max = Math.max(max, j - i + 1);\n    }\n  }\n  return max;\n}`,
          lang: 'javascript'
        },
        junior: {
          mindset: 'جونيور: Sliding Window',
          explain: 'نستخدم نافذة بتكبر وبتصغر بشكل ذكي.',
          code: `function lengthOfLongestSubstring(s) {\n  const seen = new Set();\n  let max = 0;\n  let left = 0;\n  \n  for (let right = 0; right < s.length; right++) {\n    while (seen.has(s[right])) {\n      seen.delete(s[left]);\n      left++;\n    }\n    seen.add(s[right]);\n    max = Math.max(max, right - left + 1);\n  }\n  \n  return max;\n}\n\n// O(n) time O(k) space (k = حجم الـ charset)`,
          lang: 'javascript'
        },
        senior: {
          mindset: 'سينيور: Map مع تتبع الـ Index',
          explain: 'بدل Set نستخدم Map لتخزين آخر index لكل حرف.',
          code: `function lengthOfLongestSubstring(s) {\n  const lastSeen = new Map();\n  let max = 0;\n  let left = 0;\n  \n  for (let right = 0; right < s.length; right++) {\n    // لو الحرف اتشاف قبل كده ولسه في الـ window\n    if (lastSeen.has(s[right]) && lastSeen.get(s[right]) >= left) {\n      left = lastSeen.get(s[right]) + 1;\n    }\n    lastSeen.set(s[right], right);\n    max = Math.max(max, right - left + 1);\n  }\n  \n  return max;\n}\n// Optimal: O(n) بخطوة واحدة لكل حرف`,
          lang: 'javascript'
        }
      }
    },
    {
      id: 'prob-7',
      title: 'Debounce Function',
      level: 'Hard',
      tags: ['JavaScript', 'Closures', 'Timers'],
      desc: 'اعمل دالة debounce تاخد function وwait time، وتتأكد إن الـ function مش بتتنفذ إلا بعد ما يمضي الـ wait time من آخر مرة اتنادت.',
      examples: [
        { input: 'debounce(fn, 500)', output: 'fn بتتنفذ مرة واحدة بعد 500ms من آخر call' }
      ],
      solutions: {
        beginner: {
          mindset: 'مبتدئ: setTimeout بسيط',
          explain: 'نستخدم setTimeout ونلغيه لو جه call جديد.',
          code: `function debounce(fn, wait) {\n  let timer;\n  \n  return function(...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => {\n      fn.apply(this, args);\n    }, wait);\n  };\n}\n\n// استخدام\nconst debouncedSearch = debounce((query) => {\n  console.log("بحث عن:", query);\n}, 500);\n\ninput.addEventListener('input', e => debouncedSearch(e.target.value));`,
          lang: 'javascript'
        },
        junior: {
          mindset: 'جونيور: مع immediate option',
          explain: 'نضيف option عشان تنفذ فوراً أو بعد الـ wait.',
          code: `function debounce(fn, wait, immediate = false) {\n  let timer;\n  \n  return function(...args) {\n    const callNow = immediate && !timer;\n    \n    clearTimeout(timer);\n    timer = setTimeout(() => {\n      timer = null;\n      if (!immediate) fn.apply(this, args);\n    }, wait);\n    \n    if (callNow) fn.apply(this, args);\n  };\n}`,
          lang: 'javascript'
        },
        senior: {
          mindset: 'سينيور: مع cancel وflush وPromise support',
          explain: 'نعمل debounce كامل زي الـ lodash مع cancel وflush.',
          code: `function debounce(fn, wait) {\n  let timer = null;\n  let resolve;\n  \n  const debounced = function(...args) {\n    clearTimeout(timer);\n    \n    return new Promise(res => {\n      resolve = res;\n      timer = setTimeout(() => {\n        const result = fn.apply(this, args);\n        resolve(result);\n        timer = null;\n      }, wait);\n    });\n  };\n  \n  // Cancel الـ pending call\n  debounced.cancel = () => {\n    clearTimeout(timer);\n    timer = null;\n  };\n  \n  // نفّذ فوراً\n  debounced.flush = function(...args) {\n    clearTimeout(timer);\n    return fn.apply(this, args);\n  };\n  \n  return debounced;\n}`,
          lang: 'javascript'
        }
      }
    },
    {
      id: 'prob-8',
      title: 'Deep Clone Object',
      level: 'Hard',
      tags: ['JavaScript', 'Recursion', 'Objects'],
      desc: 'اعمل دالة تعمل deep clone لـ object من غير ما تستخدم JSON.parse/stringify أو structuredClone.',
      examples: [
        { input: '{ a: 1, b: { c: 2 } }', output: 'نسخة كاملة مستقلة' }
      ],
      solutions: {
        beginner: {
          mindset: 'مبتدئ: JSON trick',
          explain: 'أسرع طريقة بس بيها حدود (مش بيشتغل مع functions وDates وcircular).',
          code: `function deepClone(obj) {\n  return JSON.parse(JSON.stringify(obj));\n}\n\n// ⚠️ بيفشل مع: Functions, Date, undefined, circular refs`,
          lang: 'javascript'
        },
        junior: {
          mindset: 'جونيور: Recursion',
          explain: 'نكلون كل نوع بيانات بشكل مناسب.',
          code: `function deepClone(obj) {\n  if (obj === null || typeof obj !== 'object') return obj;\n  if (obj instanceof Date) return new Date(obj);\n  if (Array.isArray(obj)) return obj.map(deepClone);\n  \n  const cloned = {};\n  for (const key in obj) {\n    if (obj.hasOwnProperty(key)) {\n      cloned[key] = deepClone(obj[key]);\n    }\n  }\n  return cloned;\n}`,
          lang: 'javascript'
        },
        senior: {
          mindset: 'سينيور: مع Circular References',
          explain: 'نستخدم WeakMap عشان نتجنب infinite loop مع الـ circular references.',
          code: `function deepClone(obj, seen = new WeakMap()) {\n  if (obj === null || typeof obj !== 'object') return obj;\n  \n  // Handle circular reference\n  if (seen.has(obj)) return seen.get(obj);\n  \n  // Handle special types\n  if (obj instanceof Date) return new Date(obj);\n  if (obj instanceof RegExp) return new RegExp(obj);\n  if (obj instanceof Map) {\n    const clone = new Map();\n    seen.set(obj, clone);\n    obj.forEach((v, k) => clone.set(deepClone(k, seen), deepClone(v, seen)));\n    return clone;\n  }\n  \n  const clone = Array.isArray(obj) ? [] : Object.create(Object.getPrototypeOf(obj));\n  seen.set(obj, clone);\n  \n  for (const key of Reflect.ownKeys(obj)) {\n    clone[key] = deepClone(obj[key], seen);\n  }\n  \n  return clone;\n}`,
          lang: 'javascript'
        }
      }
    }
  ]
};
