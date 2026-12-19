import { AxeBuilder } from '@axe-core/playwright'
import { expect, type Page } from '@playwright/test'

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']

const summarize = (violations: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']) =>
  violations.map((violation) => ({
    rule: violation.id,
    help: violation.help,
    targets: violation.nodes.map((node) => node.target.join(' ')),
  }))

// WCAG 2.1 A·AA 기준 검사. 색 대비는 시안 색(회색 보조 글자)을 그대로 쓰기로 해서 제외한다
// (docs/DECISIONS.md "접근성").
export const expectNoA11yViolations = async (page: Page) => {
  const allButContrast = await new AxeBuilder({ page })
    .withTags(WCAG_TAGS)
    .disableRules(['color-contrast'])
    .analyze()

  expect(summarize(allButContrast.violations)).toEqual([])
}
