import './App.css'
import Title from "./components/Title/Title"
import Author from "./components/Author/Author"
import Genre from "./components/Genre/Genre"
import Pages from "./components/Pages/Pages"
import Year from "./components/Year/Year"
import Description from "./components/Description/Description"
import Reviews from "./components/Reviews/Reviews"

export default function App() {
  return (
    <div className="wrapper">
      <Title title="1984" />
      <Author author="Джордж Орвелл" />
      <Genre genre="Антиутопія, політична фантастика" />
      <Pages pages={328} />
      <Year year={1949} />
      <Description description={
        '«1984» — антиутопічний роман Джорджа Орвелла про тоталітарне суспільство, де держава контролює думки, мову та свободу людини.'} />
      <Reviews />
    </div>
  )
}
