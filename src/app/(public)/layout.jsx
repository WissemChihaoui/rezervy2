import { getLayoutData } from 'src/lib/api/layout'

export default async function PublicLayout({ children }) {
  const { categories, cities } = await getLayoutData()

  return (
    <>
      <header>Header — {categories.length} categories, {cities.length} cities</header>
      {children}
      <footer>Footer</footer>
    </>
  )
}