import FruitList from "./task/fruits"
import Greeting from "./task/ConditionalRendering "
import EvenNumbers from "./task/FilteredlistRenderingEvenNumbers"
import ToggleList from "./task/ToggleListitems"
import ClickList from "./task/ListwithClickEvent"
import TimeGreeting from "./task/MultipleReturnsBasedonCondition"
import ItemList from "./task/RenderingEmptyLists"
import UserList from "./task/Listwithobject";
import NameList from "./task/ListWithKeys";
import NumberList from "./task/Numberslist";
import TaskList from "./task/ListWithConditionalRendering";
function App() {
 return(
<>
<h1>Welcome to react class</h1>
<NumberList/>
<UserList/>
<NameList/>
<TaskList/> 
<FruitList/>  
<Greeting/>
<EvenNumbers/>
<ToggleList/>
<ClickList/>
<TimeGreeting/>
<ItemList/>
</>
 )
}
export default App
