import React from 'react'
import { render, screen } from '@testing-library/react'
import { ChakraProvider } from '@chakra-ui/react'
import theme from '../../theme'
import FbPlus from './FbPlus'

test('FbPlus renders headline and BUY A PASS button', () => {
  render(
    <ChakraProvider theme={theme}>
      <FbPlus />
    </ChakraProvider>
  )

  expect(screen.getByText(/Introducing/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /BUY A PASS/i })).toBeInTheDocument()
})
