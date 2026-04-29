import { Page, Navbar, Block, BlockTitle } from 'konsta/react'

export function HomePage() {
  return (
    <Page>
      <Navbar title="PWA Template" />
      <BlockTitle>Welcome</BlockTitle>
      <Block strong inset>
        <p>
          Your app starts here. Edit{' '}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-sm dark:bg-gray-800">
            src/pages/HomePage.tsx
          </code>{' '}
          to get started.
        </p>
      </Block>
    </Page>
  )
}
