import { Button, Container, Group, Image } from '@mantine/core';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';


function GuestHeader() {

    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()




    return (

        <Container size={1213} mx="auto">
            <Group justify="space-between" align="center" w="100%">

                <Group>
                    <Button
                        h={50}
                        w={120}
                        radius={22}
                        fw={500}
                        color="#DDC58F"
                        style={{ color: 'black' }}
                        onClick={() => navigate('/register')}


                    >
                        Sign In Now
                    </Button>
                    <Button
                        h={50}
                        w={120}
                        radius={22}
                        fw={500}
                        variant="outline"
                        color="#C1A769"
                        style={{ color: 'black' }}
                        onClick={() => navigate('/login')}


                    >
                        Sign Up
                    </Button>
                </Group>
                <Group align="center">


                    <Image w={70} h={70} src="/logo.png" />
                </Group>

            </Group>
        </Container>

    );
}

export default GuestHeader;
