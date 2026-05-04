import { useEffect } from "react"

type Props = {
  age: number
  name: string
}

export function useMessage({ name, age }: Props) {
  function show(message: string) {
    console.log(name, age, message)
  }

  useEffect(() => {
    console.log("useEffect do useMessage")
  }, [])

  return { show }
}
