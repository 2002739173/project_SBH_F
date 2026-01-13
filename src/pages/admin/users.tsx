import React, { useEffect, useState } from 'react'

import Layout from '../../components/layout/ui'

import { Button, Grid, Group, Title } from '@mantine/core';
import axios from 'axios';
import UserTable from '../../components/user/user-table/ui';
import { AdminSideBar } from '../../components/layout/sidebar/admin-sidebar';
import CreateBakeryModal from '../../components/user/bakery-owner-modal/ui';
function Users() {
    const [users, setUsers] = useState([]);

    const loadUsers = async (page = 1) => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get(
                `http://127.0.0.1:8000/api/admin/users?page=${page}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );

            setUsers(res.data.data || []);

        } catch (error) {
            console.error("Error loading products:", error);
        } finally {

        }
    };

    useEffect(() => {
        loadUsers(1);
    }, []);
    const [opened, setOpened] = useState(false);
    return (<Layout dashboard sidebar={<AdminSideBar />}>
        <Group justify='space-between'>
            <Title my={40} c={'#141414'}>
                User Management
            </Title>
            <Button h={50} w={125} color={'#978252'} radius={'26px'} onClick={() => setOpened(true)}>Add Bakery</Button>
        </Group>
        <UserTable
            data={users}


        />
        <CreateBakeryModal opened={opened} onClose={() => setOpened(false)} />
    </Layout>

    )
}

export default Users