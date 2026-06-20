import type { CollectionBeforeValidateHook } from 'payload'

/**
 * 將任意字串轉換為 slug
 * - 保留中文字元
 * - 英文轉小寫
 * - 空格與特殊字元轉為連字號
 */
function toSlug(str: string): string {
  return (
    str
      .toLowerCase()
      .trim()
      // 保留中文、英數、連字號，其餘替換為連字號
      .replace(/[^\u4e00-\u9fff\u3400-\u4dbfa-z0-9\-]/g, '-')
      // 合併連續連字號
      .replace(/-+/g, '-')
      // 移除首尾連字號
      .replace(/^-|-$/g, '')
  )
}

/**
 * 建立一個 beforeValidate hook，自動從指定欄位生成 slug
 *
 * @param sourceField - 用來生成 slug 的來源欄位名稱
 *
 * 使用方式：
 * ```ts
 * hooks: {
 *   beforeValidate: [slugHook('title')],
 * }
 * ```
 */
export function slugHook(sourceField: string): CollectionBeforeValidateHook {
  return async ({ data, operation, originalDoc }) => {
    if (!data) return data

    const currentSlug = data.slug as string | undefined
    const sourceValue = data[sourceField] as string | undefined

    // 只在建立或更新時處理
    if (operation !== 'create' && operation !== 'update') return data

    // 情況 1：slug 為空 → 從來源欄位生成
    if (!currentSlug && sourceValue) {
      data.slug = toSlug(sourceValue)
      return data
    }

    // 情況 2：slug 有值但格式不佳 → 正規化
    if (currentSlug && currentSlug !== toSlug(currentSlug)) {
      data.slug = toSlug(currentSlug)
      return data
    }

    // 情況 3：更新時 slug 仍為空，嘗試從 originalDoc 取得
    if (!currentSlug && !sourceValue && originalDoc) {
      const originalSource = originalDoc[sourceField] as string | undefined
      if (originalSource) {
        data.slug = toSlug(originalSource)
        return data
      }
    }

    return data
  }
}
