import { IconBrandInstagram, IconBrandTwitter, IconBrandYoutube } from '@tabler/icons-react';
import { ActionIcon, Container, Group, Image, Stack, Text } from '@mantine/core';

import classes from './FooterLinks.module.css';

const data = [
    {
        title: 'Contact',
        links: [
            { label: '9565 S. Railroad Dr.', link: '#' },
            { label: 'Spring Valley, NY 10977', link: '#' },
            { label: 'Syria', link: '#' },
            { label: '0800 01234 5678', link: '#' },
        ],
    },
    {
        title: 'Navigation',
        links: [
            { label: 'Home', link: '#' },
            { label: 'Navigation Item', link: '#' },
            { label: 'Other Nav Item', link: '#' },

        ],
    },
    {
        title: 'Social media',
        links: [
            { label: 'Twitter', link: '#' },
            { label: 'Facebook', link: '#' },
            { label: 'Instagram', link: '#' },

        ],
    },
    {
        title: 'Legal',
        links: [
            { label: 'Privacy Policty', link: '#' },
            { label: 'Cookie Agreement', link: '#' },
            { label: 'Terms of Service', link: '#' },

        ],
    },
];

export function FooterLinks() {
    const groups = data.map((group) => {
        const links = group.links.map((link, index) => (
            <Text<'a'>
                key={index}
                className={classes.link}
                component="a"

                href={link.link}
                fz={14} fw={400}
                c='#FFFFFF'
                py={6}
                onClick={(event) => event.preventDefault()}
            >
                {link.label}
            </Text>
        ));

        return (
            <div className={classes.wrapper} key={group.title}>
                <Text mb={10} fz={16} fw={700} c='#FFFFFF' className={classes.title}>{group.title}</Text>
                {links}
            </div>
        );
    });

    return (

        <Container size={1336} mx="auto" className={classes.inner}>
            <Stack align='flex-start' className={classes.logo} maw={225}>
                <Image w={100} height={100} src="/logo.png" />
                <Text size="md" c="#FFFFFF" fw={400} className={classes.description}>
                    The Best Service Booking Hub
                    For Bakeries
                </Text>
            </Stack>
            <Group gap={26} align='flex-start' className={classes.groups}>{groups}</Group>
        </Container>


    );
}