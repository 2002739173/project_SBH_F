
import { Box, Button, Group, Image, ScrollArea } from '@mantine/core';

import classes from './sidebar.module.css';

import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
const data = [
    { label: 'User Management', link: 'users' },
    { label: 'Order Management', link: 'orders' },
    { label: 'Bakery Management', link: 'bakeries' },

];

export function AdminSideBar() {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const location = useLocation();
    const pathAfterDashboard = location.pathname.split("/dashboard/")[1];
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
    const links = data.map((link) => (
        <a
            className={classes.link}
            data-active={link.link === pathAfterDashboard || undefined}
            href={`/admin/dashboard/${link.link}`}
            onClick={(event) => {
                event.preventDefault()

                navigate(`/admin/dashboard/${link.link}`)
            }}
            key={link.label}
        >
            {link.label}
        </a>
    ));


    return (
        <nav className={classes.navbar}>
            <div className={classes.header}>
                <Group justify="space-between">
                    <Image w={100} h={100} src="/logo.png" />

                </Group>
            </div>

            <ScrollArea className={classes.links}>
                <div className={classes.main}>


                    {links}
                </div>
            </ScrollArea>

            <div className={classes.footer}>
                <Button
                    radius={13}
                    w={225}
                    h={45}
                    c='#D85A5A'
                    color="#FCE1E2"
                    loading={loading}
                    onClick={handleLogOut}
                    style={{ borderColor: '#D85A5A' }}
                >
                    Log out
                </Button>
            </div>
        </nav>
    );
}