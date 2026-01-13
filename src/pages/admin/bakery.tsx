import React, { useEffect, useState } from 'react'

import Layout from '../../components/layout/ui'
import OrdersTable from '../../components/orders/order-table/ui'
import { Button, Group, Title } from '@mantine/core';
import axios from 'axios';
import { AdminSideBar } from '../../components/layout/sidebar/admin-sidebar';
import BakeryTable from '../../components/bakeries/bakery-table/ui';
import CreateBakeryModal from '../../components/bakeries/bakery-modal/create-modal/ui';
import EditBakeryModal from '../../components/bakeries/bakery-modal/update-modal/ui';
import ShowImageModal from '../../components/common/image-modal/ui';

function Bakeries() {
    const [bakeries, setBakeries] = useState([]);
    const [createOpened, setCreateOpened] = useState(false);
    const [editOpened, setEditOpened] = useState(false);
    const [showOpened, setShowOpened] = useState(false);
    const [selectedBakery, setSelectedBakery] = useState<number | null>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const handleEditBakery = (bakery: any) => {
        setSelectedBakery(bakery);
        setEditOpened(true);
    };
    const handleShowImage = (bakery: any) => {
        setSelectedImage(bakery);
        setShowOpened(true);
    };

    const loadOrders = async (page = 1) => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get(
                `http://127.0.0.1:8000/api/admin/bakery?page=${page}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );
            console.log(res.data)
            setBakeries(res.data.bakeries.data || []);

        } catch (error) {
            console.error("Error loading products:", error);
        } finally {

        }
    };
    useEffect(() => {
        loadOrders(1);
    }, []);

    return (<Layout dashboard sidebar={<AdminSideBar />}>
        <Group justify='space-between'>
            <Title my={40} c={'#141414'}>
                Bakery Management
            </Title>
            <Button h={50} w={125} color={'#978252'} radius={'26px'} onClick={() => setCreateOpened(true)}>Add Bakery</Button>
        </Group>
        <BakeryTable
            data={bakeries}
            onEdit={handleEditBakery}
            onShowPicture={handleShowImage}
        />
        <ShowImageModal url={selectedImage} opened={showOpened} onClose={() => setShowOpened(false)} />
        <CreateBakeryModal opened={createOpened} onClose={() => setCreateOpened(false)} />
        <EditBakeryModal
            opened={editOpened}
            onClose={() => setEditOpened(false)}
            bakeryId={selectedBakery}
            onUpdated={() => loadOrders(1)}
        />
    </Layout>

    )
}

export default Bakeries