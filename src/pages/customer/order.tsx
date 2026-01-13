import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../../components/layout/ui';
import {
    Avatar,
    Button,
    Card,
    Container,
    Grid,
    Group,
    Image,
    NumberInput,
    Rating,
    Select,
    Stack,
    Text,
    Textarea,
    Title,
} from '@mantine/core';
import { DateTimePicker } from '@mantine/dates';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { showNotification } from '@mantine/notifications';
import { Carousel } from '@mantine/carousel';
interface ProductItem {
    product_id: number;
    quantity: number;
    bread_type: string;
    bread_size: string;
}

interface FormValues {
    bakery_id: string;
    delivery_date: string | null;
    special_notes: string;
    payment_method: string;
    products: ProductItem[];
}

interface BakeryProduct {
    id: number;
    name: string;
    price: number;
}

interface ProductsResponse {
    products: {
        data: BakeryProduct[];
        current_page: number;
        last_page: number;
    };
}

const SubmitOrder: React.FC = () => {
    const [searchParams] = useSearchParams();
    const [products, setProducts] = useState<BakeryProduct[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [loadingSubmit, setLoadingSubmit] = useState<boolean>(false);
    const navigate = useNavigate()
    const bakeryId = searchParams.get("bakery");
    const [reviews, setReviews] = useState<any[]>([]);
    const form = useForm<FormValues>({
        initialValues: {
            bakery_id: bakeryId ?? '',
            delivery_date: null,
            special_notes: '',
            payment_method: 'Cash on delivery',
            products: [
                { product_id: 1, quantity: 1, bread_type: '', bread_size: '' },
            ],
        },

        validate: {
            delivery_date: (value) =>
                value ? null : "Delivery date is required",

            products: (products) => {
                if (products.length === 0) {
                    return "You must add at least one product";
                }
                const ids = products.map(p => p.product_id);
                const hasDuplicate = ids.some((id, i) => ids.indexOf(id) !== i);
                if (hasDuplicate) {
                    return "You cannot select the same product twice";
                }

                // Validate each product
                for (const p of products) {
                    if (!p.product_id) return "Product is required";
                    if (!p.bread_type) return "Bread type is required";
                    if (!p.bread_size) return "Bread size is required";
                    if (!p.quantity || p.quantity < 1) return "Quantity must be at least 1";
                }

                return null;
            },
        },
    });


    const loadReviews = async () => {

        const token = localStorage.getItem("token");
        try {
            const res = await axios.get<any>(
                `http://127.0.0.1:8000/api/customer/review/${bakeryId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );

            setReviews(res.data.reviews || []);

        } catch (error) {
            console.error("Error loading products:", error);
        }
    }
    useEffect(() => {
        loadProducts();
        loadReviews()
    }, []);
    const loadProducts = async () => {
        setLoading(true);
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get<ProductsResponse>(
                `http://127.0.0.1:8000/api/customer/bakeries/${bakeryId}/products`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: 'application/json',
                    },
                }
            );

            setProducts(res.data.products.data || []);
        } catch (error) {
            console.error('Error loading products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
        loadReviews()
    }, []);

    const addProduct = () => {
        form.setFieldValue('products', [
            ...form.values.products,
            { product_id: 0, quantity: 1, bread_type: '', bread_size: '' },
        ]);
    };

    const removeProduct = (index: number) => {
        const updated = [...form.values.products];
        updated.splice(index, 1);
        form.setFieldValue('products', updated);
    };

    const handleSubmit = async () => {
        const payload = {
            bakery_id: parseInt(form.values.bakery_id, 10),
            delivery_date: form.values.delivery_date,
            payment_method: form.values.payment_method,
            special_notes: form.values.special_notes,
            products: form.values.products.map((p) => ({
                product_id: p.product_id,
                quantity: p.quantity,
                bread_type: p.bread_type,
                bread_size: p.bread_size,
            })),
        };
        if (!form.validate().hasErrors) {
            setLoadingSubmit(true);
            const token = localStorage.getItem("token");
            try {

                await axios.post(
                    'http://127.0.0.1:8000/api/customer/order/submit',
                    payload,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            Accept: 'application/json',
                        },
                    }
                );


                showNotification({
                    title: "Submit Order",
                    message: 'Order submitted successfully!',
                    color: "green",
                });

                navigate('/orders')
            } catch (error: any) {
                setLoading(false)
                console.error(error);
                showNotification({
                    title: "Submit Failed",
                    message: error.response.data.message,
                    color: "red",
                });

            } finally {
                setLoadingSubmit(false)
            }
        }
    };

    return (
        <Layout>
            <Container size={1200}>
                <Stack gap={32}>
                    <Image />
                    <Group h={160} justify="space-between">
                        <Stack>
                            <Title c="#242424">Order Your Bread</Title>
                            <Text fz={32} c="#767676">
                                You can create your order by filling up the information
                            </Text>
                        </Stack>
                        <Button
                            w={220}
                            leftSection={<IconPlus color="#978252" />}
                            h={69}
                            radius={16}
                            color="#978252"
                            variant="outline"
                            loading={loadingSubmit}
                            onClick={handleSubmit}
                        >
                            Submit Order
                        </Button>
                    </Group>

                    <Grid>
                        <Grid.Col span={12}>
                            <DateTimePicker
                                radius={53}
                                styles={{ section: { marginLeft: 20, marginRight: 20 }, input: { paddingLeft: 60, height: 60 } }}
                                leftSection={<Image src="/clarity_date-line.png" />}
                                placeholder="Delivery Date & Time"
                                value={form.values.delivery_date}
                                error={form.errors['delivery_date']}
                                onChange={(value: string | null) => form.setFieldValue('delivery_date', value)}
                            />
                        </Grid.Col>

                        <Grid.Col span={12}>
                            <Stack gap="md">
                                {form.values.products.map((product, index) => (
                                    <Group key={index}>

                                        <Select
                                            radius={30}
                                            error={form.errors['products']}
                                            styles={{
                                                section: { marginLeft: 10, marginRight: 10 },
                                                input: { paddingLeft: 60, height: 60 },
                                            }}
                                            leftSection={<Image src="/hugeicons_bread-01.png" width={24} />}
                                            placeholder="Bread Type"
                                            data={products.map((p) => ({ label: p.name, value: p.id.toString() }))}
                                            value={product.bread_type}
                                            onChange={(val: string | null) => {
                                                if (!val) return;
                                                const exists = form.values.products.some(
                                                    (p, i) => p.product_id === parseInt(val) && i !== index
                                                );

                                                if (exists) {
                                                    showNotification({
                                                        title: "Duplicate Product",
                                                        message: "This product is already added!",
                                                        color: "red",
                                                    });
                                                    return;
                                                }

                                                const updated = [...form.values.products];
                                                updated[index].bread_type = val;
                                                updated[index].product_id = parseInt(val);
                                                form.setFieldValue('products', updated);
                                            }}
                                            w={400}
                                        />


                                        <Select
                                            radius={30}
                                            styles={{
                                                section: { marginLeft: 10, marginRight: 10 },
                                                input: { paddingLeft: 60, height: 60 },
                                            }}
                                            leftSection={<Image src="/hugeicons_bread-01.png" width={24} />}
                                            placeholder="Bread Size"
                                            data={['Small', 'Medium', 'Large']}
                                            value={product.bread_size}
                                            onChange={(val: string | null) => {
                                                const updated = [...form.values.products];
                                                if (val) {
                                                    updated[index].bread_size = val;
                                                    form.setFieldValue('products', updated);
                                                }
                                            }}
                                            w={400}
                                        />


                                        <NumberInput
                                            radius={30}
                                            min={1}
                                            value={product.quantity}
                                            styles={{
                                                section: { marginLeft: 10, marginRight: 10 },
                                                input: { paddingLeft: 60, height: 60 },
                                            }}
                                            leftSection={<Image src="/number-icon.png" width={24} />}
                                            onChange={(val: number | string) => {
                                                const updated = [...form.values.products];

                                                updated[index].quantity = val as number;
                                                form.setFieldValue('products', updated);


                                            }}
                                            w={200}
                                        />


                                        <Button
                                            color="red"
                                            onClick={() => removeProduct(index)}
                                            variant="outline"
                                            radius={16}
                                        >
                                            <IconTrash size={16} />
                                        </Button>
                                    </Group>
                                ))}


                                <Button
                                    leftSection={<IconPlus />}
                                    onClick={addProduct}
                                    variant="outline"
                                    radius={16}
                                    w={220}
                                    mt="sm"
                                    color="#978252"
                                >
                                    Add Another Product
                                </Button>
                            </Stack>
                        </Grid.Col>

                        <Grid.Col span={12}>
                            <Textarea
                                radius={30}
                                maxRows={5}

                                styles={{ section: { marginLeft: 20, marginRight: 20 }, input: { paddingLeft: 60, height: 179 } }}
                                leftSection={<Image src="Vector (3).png" />}
                                placeholder="Special Notes..."
                                value={form.values.special_notes}
                                onChange={(e) => form.setFieldValue('special_notes', e.currentTarget.value)}
                                error={form.errors['special_notes']}
                            />
                        </Grid.Col>
                    </Grid>
                </Stack>
                <Stack gap={33} mt={33}>
                    <Title fz={45} c="#242424">
                        Rating and reviews
                    </Title>

                    <Carousel
                        slideSize={{ base: "100%", sm: "50%", md: "33.333%" }}
                        slideGap="lg"


                        withControls
                        withIndicators
                    >
                        {reviews.map((review, index) => (
                            <Carousel.Slide key={index}>
                                <Card
                                    shadow="lg"
                                    radius={22}
                                    py={34}
                                    px={40}
                                    style={{ border: "1px solid #A1A1A1" }}
                                >
                                    <Stack gap={18}>
                                        <Group>
                                            <Image w={70} h={70} src="/avatar.png" />
                                            <Stack gap={4}>
                                                <Text fz={22} fw={500} c="#978252">
                                                    {review.user.email}
                                                </Text>
                                                <Rating
                                                    color="#C1A769"
                                                    size="lg"
                                                    value={review.rating}
                                                    readOnly
                                                />
                                            </Stack>
                                        </Group>

                                        <Text>{review.notes}</Text>
                                    </Stack>
                                </Card>
                            </Carousel.Slide>
                        ))}
                    </Carousel>
                </Stack>

            </Container>
        </Layout>
    );
};

export default SubmitOrder;
