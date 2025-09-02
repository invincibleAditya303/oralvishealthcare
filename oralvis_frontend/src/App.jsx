import { BrowserRouter, Route, Switch } from 'react-router-dom'

import './App.css'
import Home from './components/Home'
import Login from './components/LoginForm'
import ProtectedRoute from './components/ProtectedRoute'
import UploadForm from './components/UpdateForm'
import ScanTable from './components/ScanViewer'


const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/login" component={Login} />
      <ProtectedRoute exact path="/" component={Home} />
      <ProtectedRoute exact path="/upload" component={UploadForm} />
      <ProtectedRoute exact path='/scans' component={ScanTable} />
    </Switch>
  </BrowserRouter>
)

export default App
