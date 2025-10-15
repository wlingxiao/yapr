import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import OuterLink from '../OuterLink.vue'

describe('OuterLink', () => {
  it('renders properly', () => {
    const wrapper = mount(OuterLink, {
      props: { href: 'https://example.com' },
      slots: {
        default: 'Example',
      },
    })
    expect(wrapper.text()).toContain('Example')
  })
})
