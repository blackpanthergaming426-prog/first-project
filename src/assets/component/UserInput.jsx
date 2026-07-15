import styled from"styled-components"
  const Label=styled.h1`
  color:red;
  background-color:yellow;
  &:hover{
  color:blue;
  } 

  `
const Input=styled.input`border-radius:20px`;
const UserInput = ({label,...props}) => {
  return (
    <>
    <Label>{label}</Label>
    <Input type="text" />
    </>
    
  )
}

export default UserInput
