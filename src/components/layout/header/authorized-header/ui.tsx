import { Button, Container, Group, Image } from '@mantine/core';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
const links = [
    { link: 'Bakeries', label: 'Home' },
    { link: 'orders', label: 'My Orders' },
];

function AuthorizedHeader() {

    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const location = useLocation();
    const pathAfterDashboard = location.pathname.split("/")[1];
    console.log(pathAfterDashboard, links[0].link)
    const handleLogOut = async () => {
        setLoading(true);
        const token = localStorage.getItem("token");
        try {
            await axios.post(
                "http://localhost:8000/api/logout",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                    },
                }
            );
            localStorage.clear()
            navigate('/login')
        } catch (error: any) {
        } finally {
            setLoading(false);
        }
    };
    const items = links.map((link) => (
        <Link
            key={link.label}
            to={`/${link.link}`}
            style={{
                fontWeight: 500,
                color: pathAfterDashboard === link.link ? '#C1A769' : '#1C1C1C',
                textDecoration: 'none',
                fontSize: 20,
            }}
            data-active={pathAfterDashboard === link.link || undefined}

            onClick={(event) => {
                event.preventDefault()
                navigate(`/${link.link}`)
            }}
        >
            {link.label}
        </Link>
    ));

    return (

        <Container size={1213} mx="auto">
            <Group justify="space-between" align="center" w="100%">


                <Button
                    h={50}
                    w={120}
                    radius={22}
                    variant="outline"
                    color="#D85A5A"
                    style={{ color: 'black' }}
                    loading={loading}
                    leftSection={<Image src={'/logout-icon (1).png'} />}
                    onClick={handleLogOut}
                >
                    Sign Out
                </Button>


                <Group align="center">
                    <Group gap={35} visibleFrom="xs">
                        {items}
                    </Group>

                    <Image w={70} h={70} src="/logo.png" />
                </Group>

            </Group>
        </Container>

    );
}

export default AuthorizedHeader;
