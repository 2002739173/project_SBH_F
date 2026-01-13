import { Box, Center, Container, Group, Image, Stack, Text, Title } from '@mantine/core'
import React from 'react'

function HeroSection() {
    return (
        <Box bg={'#FBF8F1'} h={682} display="flex" style={{ alignItems: 'center' }}>
            <Container w="100%" size={1213} mx='auto' px={0}>
                <Group wrap='nowrap' w='100%' justify='space-between'>
                    <Stack w={545}>
                        <Title fz={57} c='#1E1E1E'>
                            Bakeries Booking Services
                        </Title>
                        <Text c='#626262' fz={32}>
                            Freshly brewed coffee and delicious treats, crafted with passion to brighten your day. Relax, sip, and savor the moments with us.
                        </Text>

                    </Stack>
                    <Image src='/login-image.png' w={481} h={435} />
                </Group>
            </Container>
        </Box>
    )
}

export default HeroSection