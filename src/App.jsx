import AddLoader from "./questions/add-loader"
import AutoComplete from "./questions/auto-complete"
import Calculator from "./questions/calculator"
import Carousel from "./questions/carousel"
import DragAndDrop from "./questions/drag_drop/drag_and_drop"
import FileExplorer from "./questions/file-explorer"
import VirtualizedGoogleSheet from "./questions/google-sheet"
import GridGenerator from "./questions/grid-generator"
import GridLight from "./questions/grid-light"
import InfiniteScroll from "./questions/infinite-scroll"
import HardWriteLayout from "./questions/masonary-layout/hardwrite"
import StableMasonry from "./questions/masonary-layout/softwrite"
import NestedCheckbox from "./questions/nested_checkbox"
import NewsFeed from "./questions/news-feed"
import OverlappingCircle from "./questions/overlapping-circle"
import PollWidgetMain from "./questions/poll-widget"
import PriorityModal from "./questions/priority_modal"
import StarRating from "./questions/star"
import Threatre from "./questions/threatre"
import BoggleGame from "./questions/word-game"

function App() {

  return (
    <>
      {/* <Calculator/> */}
      {/* <NestedCheckbox/> */}
      {/* <PriorityModal /> */}
      {/* <PollWidgetMain /> */}
      {/* <BoggleGame /> */}
      {/* <GridLight /> */}
      {/* <OverlappingCircle/> */}
      {/* <AddLoader/> */}
      {/* <StarRating totalRating={5} /> */}
      {/* <AutoComplete/> */}
      {/* <GridGenerator /> */}
      {/* <Threatre/> */}
      {/* <FileExplorer /> */}
      {/* <HardWriteLayout/> */}
      <StableMasonry />
      {/* <NewsFeed /> */}
      {/* <VirtualizedGoogleSheet/> */}
      {/* <Carousel /> */}
      {/* <DragAndDrop/> */}
      {/* <InfiniteScroll/> */}
    </>
  )
}

export default App
