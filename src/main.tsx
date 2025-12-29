import { Provider } from "react-redux"
import { createRoot } from 'react-dom/client'
import './index.css'
import { store } from "./store/index.ts"
import AppContainer  from "@/AppContainer.tsx"
import './i18n';

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <AppContainer/>
  </Provider>,
)
