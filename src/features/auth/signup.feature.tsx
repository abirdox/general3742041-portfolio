'use client'

import React, { useState } from "react"
import { Container, Header, Content, Form, Button, Navbar, Panel, Input, Stack, VStack, Divider, InputGroup } from 'rsuite';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import { FiLogIn } from "react-icons/fi"

const Password = React.forwardRef((props, ref: React.ForwardedRef<HTMLDivElement>) => {
    const [visible, setVisible] = React.useState(false);
    const handleChange = () => {
        setVisible(!visible);
    };
    return (
        <InputGroup inside ref={ref} {...props}>
            <Input type={visible ? 'text' : 'password'} />
            <InputGroup.Button onClick={handleChange}>
                {visible ? <FaRegEye /> : <FaRegEyeSlash />}
            </InputGroup.Button>
        </InputGroup>
    );
});

interface SignUpFeatureProps {
}

export default function SignUpFeature(props: SignUpFeatureProps) {

    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [confirmPassword, setConfirmPassword] = useState<string>('')

    const signUp = () => {
        console.log(email, password, confirmPassword)
    }

    return (
        <Container>
            <Header>
                <Navbar appearance="inverse">
                    <Navbar.Brand href="/">About Me</Navbar.Brand>
                </Navbar>
            </Header>
            <Content>
                <Stack alignItems="center" justifyContent="center" style={{ height: '100%', marginTop: "20px" }}>
                    <Panel header="Sign Up" bordered style={{ width: 400 }}>
                        <Form fluid>
                            <Form.Group>
                                <Form.ControlLabel>Email address</Form.ControlLabel>
                                <Input name="email" type="text" value={email} onChange={v => setEmail(v)} />
                            </Form.Group>
                            <Form.Group>
                                <Form.ControlLabel>Password</Form.ControlLabel>
                                <Form.Control name="password" accepter={Password} value={password} onChange={e => setPassword(e.target?.value)} />
                            </Form.Group>
                            <Form.Group>
                                <Form.ControlLabel>Confirm Password</Form.ControlLabel>
                                <Form.Control name="confirm-password" accepter={Password} value={confirmPassword} onChange={e => setConfirmPassword(e.target?.value)} />
                            </Form.Group>

                            <VStack spacing={10}>
                                <Button appearance="primary" block onClick={signUp}>
                                    Sign Up
                                </Button>
                                <a href="/forget-password">Forgot password?</a>
                            </VStack>
                        </Form>

                        <Divider>OR</Divider>

                        <Button endIcon={<FiLogIn />} block href="/signin">
                            SignIn
                        </Button>
                    </Panel>
                </Stack>
            </Content>
        </Container>
    )
}
