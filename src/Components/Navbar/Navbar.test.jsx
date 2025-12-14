import React from 'react'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { ChakraProvider } from '@chakra-ui/react'
import theme from '../../theme'
import { Navbar } from './Navbar'

test('Navbar renders sign in and hamburger', () => {
  render(
    <ChakraProvider theme={theme}>
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    </ChakraProvider>
  )

  expect(screen.getByText(/Hi! Sign In/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /options/i })).toBeTruthy()
})
