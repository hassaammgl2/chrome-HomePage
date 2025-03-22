// styles
import './styles/style.css'
import './styles/searchbar.css'
import './styles/info.css'
import './styles/bookmarks.css'
// scripts
import { handleSearch } from './search'
import { updateDateTime } from "./DateTime"

handleSearch()

// Update every second
setInterval(updateDateTime, 1000);

// Initial call
updateDateTime();