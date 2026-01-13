import { Card, Container, Grid, Group, Image, Stack, Text, Title } from '@mantine/core'
import React from 'react'

function ServiceSection() {
    return (
        <Container size={1213} my={100}>
            <Group gap={70} wrap='nowrap'>
                <Stack>
                    <Stack gap={34} w={470}>
                        <Title c='#1E1E1E' fz={40}>Check out our services</Title>
                        <Text fz={22} c='#626262'>Freshly brewed coffee and delicious treats, crafted with passion to brighten your day. Relax, sip, and savor the moments with us.</Text>
                    </Stack>

                    <Image h={404} w={507} src='/Group (3).png' />
                </Stack>
                <Grid gutter={40}>
                    <Grid.Col span={6}>
                        <Card h={213} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }} withBorder py={40} px={34} radius={30}>
                            <Image w={85} h={85} src='/Simplification.png' />
                            <Text fw={500} fz={18}>Booking Service</Text>

                        </Card>
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Card h={213} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }} withBorder py={40} px={34} radius={30}>
                            <Image w={85} h={85} src='/Simplification (1).png' />
                            <Text fw={500} fz={18}>Recommendation System</Text>

                        </Card>
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Card h={213} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }} withBorder py={40} px={34} radius={30}>
                            <Image w={85} h={85} src='/Simplification (2).png' />
                            <Text fw={500} fz={18}>Registration</Text>
                        </Card>
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Card h={213} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }} withBorder py={40} px={34} radius={30}>
                            <Image w={85} h={85} src='/Simplification (3).png' />
                            <Text fw={500} fz={18}>My Orders</Text>
                        </Card>
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Card h={213} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }} withBorder py={40} px={34} radius={30}>
                            <Image w={85} h={85} src='/Simplification (4).png' />
                            <Text fw={500} fz={18}>Order Tracking</Text>
                        </Card>
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Card h={213} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }} withBorder py={40} px={34} radius={30}>
                            <Image w={85} h={85} src='/Simplification (5).png' />
                            <Text fw={500} fz={18}>Rating And review</Text>
                        </Card>
                    </Grid.Col>
                </Grid>
            </Group>
        </Container>
    )
}

export default ServiceSection