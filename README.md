# LANGUAGE CONVERTER [ PRO ]

A Telegram Mini App frontend for the existing Telebot Creator translation bot.

## Features
- Auto-detect source language in the existing TBC bot.
- Choose from 90+ target languages.
- 10 interface language choices.
- Translation request history stored locally in the Mini App; completed translations remain in the bot's existing history system.
- Telegram Web App integration using the keyboard-button `sendData` flow.

## Important integration
Open this Mini App from the bot's **reply keyboard Web App button**. Telegram only allows `Telegram.WebApp.sendData` for pages opened from a keyboard button. The bot's `*` command receives `message.web_app_data`, runs the existing `libs.translate` translation engine, and sends the result in the chat. The bot history is saved by the existing translation flow. The Mini App does not contain a second translation API or a Gemini key.

## Develop
`npm install`
`npm run build`
`npm start`
