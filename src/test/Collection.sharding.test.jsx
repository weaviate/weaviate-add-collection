/**
 * Tests for the sharding configuration section.
 *
 * Only desiredCount and virtualPerPhysical take effect at create time, and the
 * server rejects shardingConfig together with multi-tenancy.
 */
import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Collection from '../components/Collection'

async function waitForRender(container) {
  await waitFor(() => {
    expect(container.querySelector('.json-block')).toBeTruthy()
  }, { timeout: 3000 })
}

function readJson(container) {
  return JSON.parse(container.querySelector('.json-block').textContent)
}

async function openSharding(user) {
  await user.click(screen.getByRole('button', { name: /sharding configuration/i }))
}

function inputForLabel(labelText) {
  return screen.getByText(labelText).parentElement.querySelector('input[type="number"]')
}

describe('Collection — shardingConfig', () => {
  it('is not emitted by default', async () => {
    const { container } = render(<Collection />)
    await waitForRender(container)

    expect(readJson(container)).not.toHaveProperty('shardingConfig')
  })

  it('round-trips the create-time fields and drops the computed one', async () => {
    const { container } = render(
      <Collection initialJson={{
        class: 'Article',
        shardingConfig: { desiredCount: 3, virtualPerPhysical: 128, desiredVirtualCount: 384 },
      }} />
    )
    await waitForRender(container)

    expect(readJson(container).shardingConfig).toEqual({ desiredCount: 3, virtualPerPhysical: 128 })
  })

  // Its counts describe the source cluster, not a choice to carry over.
  it('does not import a config read back from a server', async () => {
    const { container } = render(
      <Collection initialJson={{
        class: 'Article',
        shardingConfig: {
          desiredCount: 3, virtualPerPhysical: 128, desiredVirtualCount: 384,
          actualCount: 3, actualVirtualCount: 384, key: '_id', strategy: 'hash', function: 'murmur3',
        },
      }} />
    )
    await waitForRender(container)

    expect(readJson(container)).not.toHaveProperty('shardingConfig')
  })

  it.each([0, -2])('drops %s, which would create a class without an index', async (desiredCount) => {
    const { container } = render(
      <Collection initialJson={{ class: 'Article', shardingConfig: { desiredCount } }} />
    )
    await waitForRender(container)

    expect(readJson(container)).not.toHaveProperty('shardingConfig')
  })

  it('emits only the fields that are set', async () => {
    const { container } = render(
      <Collection initialJson={{ class: 'Article', shardingConfig: { desiredCount: 4 } }} />
    )
    await waitForRender(container)

    expect(readJson(container).shardingConfig).toEqual({ desiredCount: 4 })
  })

  it('drops a non-integer value rather than emitting null', async () => {
    const user = userEvent.setup()
    const { container } = render(<Collection />)
    await waitForRender(container)
    await openSharding(user)

    await user.type(inputForLabel('Desired Count:'), '1.5')

    await waitFor(() => {
      expect(readJson(container)).not.toHaveProperty('shardingConfig')
    })
  })

  it('can be set and cleared through the UI', async () => {
    const user = userEvent.setup()
    const { container } = render(<Collection />)
    await waitForRender(container)
    await openSharding(user)

    const desiredCount = inputForLabel('Desired Count:')
    await user.type(desiredCount, '3')
    await waitFor(() => {
      expect(readJson(container).shardingConfig).toEqual({ desiredCount: 3 })
    })

    await user.clear(desiredCount)
    await waitFor(() => {
      expect(readJson(container)).not.toHaveProperty('shardingConfig')
    })
  })
})

describe('Collection — sharding alongside other sections', () => {
  it('is emitted together with replication', async () => {
    const { container } = render(
      <Collection nodesNumber={3} initialJson={{
        class: 'Article',
        replicationConfig: { factor: 3 },
        shardingConfig: { desiredCount: 2 },
      }} />
    )
    await waitForRender(container)

    const json = readJson(container)
    expect(json.replicationConfig.factor).toBe(3)
    expect(json.shardingConfig).toEqual({ desiredCount: 2 })
  })

  it('is left out, with a notice, when multi-tenancy is enabled', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Collection initialJson={{
        class: 'Article',
        multiTenancyConfig: { enabled: true },
        shardingConfig: { desiredCount: 2 },
      }} />
    )
    await waitForRender(container)

    expect(readJson(container)).not.toHaveProperty('shardingConfig')
    await openSharding(user)
    expect(screen.getByText(/multi-tenancy is enabled/i)).toBeTruthy()
  })
})
