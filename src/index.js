import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './config/App'
import { Provider } from 'react-redux'
import { ConfigProvider } from 'antd'

import store from './redux/store'

const root = createRoot(document.getElementById('root'))
root.render(
  <Provider store={store}>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#F55139',
        },
      }}
    >
      <App />
    </ConfigProvider>
  </Provider>,
)
