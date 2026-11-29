import Document, { Html, Head, Main, NextScript } from 'next/document'
import React from 'react'

export default class MyDocument extends Document {
  render() {
    return React.createElement(
      Html,
      { lang: 'en' },
      React.createElement(Head),
      React.createElement('body', null,
        React.createElement(Main),
        React.createElement(NextScript)
      )
    )
  }
}
