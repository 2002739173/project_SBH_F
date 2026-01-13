import {
  Button,
  Container,
  Divider,
  Group,
  Image,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { IconLockFilled, IconMailFilled } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { useForm } from "@mantine/form";
import axios from "axios";
import { showNotification } from "@mantine/notifications";
import { useState } from "react";
import useRoleRedirect from "../../utils/redirect";

function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { redirectByRole } = useRoleRedirect();
  // ---------------------- FORM ----------------------
  const form = useForm({
    initialValues: {
      credential: "",
      password: "",
    },

    validate: {
      credential: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Enter a valid email",
      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,
    },
  });

  // ---------------------- HANDLE SUBMIT ----------------------
  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login",
        {
          credential: values.credential,
          password: values.password,
        },
        {
          headers: { Accept: "application/json" },
        }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.user.role);
      localStorage.setItem('userId', response.data.user.id)
      showNotification({
        title: "Login Successful",
        message: `Welcome back, ${response.data.user?.name || "User"}!`,
        color: "green",
      });

      redirectByRole(response.data.user.role);
    } catch (error: any) {
      console.error("LOGIN ERROR:", error);


      showNotification({
        title: "Login Failed",
        message: error.response?.data?.message || "Invalid credentials",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper bg={"#1E1E1E"} h="100vh">
      <Container size={1500}>
        <Image pt={25} w={120} height={120} src="./logo.png" />

        <Group pt={45} w="100%" justify="space-between">
          <Stack gap={50}>
            <Stack gap={17}>
              <Text fw={500} c={"white"} fz={32}>
                Welcome Back!
              </Text>
              <Text fw={400} c={"white"} fz={24}>
                Enter your credentials to login
              </Text>
            </Stack>

            {/* ---------------------- FORM FIELDS ---------------------- */}
            <form onSubmit={form.onSubmit(handleSubmit)}>
              <Stack gap={19}>
                <TextInput
                  {...form.getInputProps("credential")}
                  leftSection={<IconMailFilled color={"#DDC58F"} />}
                  radius={53}
                  styles={{
                    section: { marginLeft: 20, marginRight: 20 },
                    input: { paddingLeft: 60, height: 60 },
                  }}
                  w={600}
                  placeholder="Type email..."
                />

                <PasswordInput
                  {...form.getInputProps("password")}
                  radius={53}
                  leftSection={<IconLockFilled color={"#DDC58F"} />}
                  styles={{
                    section: { marginLeft: 20 },
                    innerInput: { marginLeft: 20 },
                    input: { height: 60 },
                  }}
                  w={600}
                  placeholder="Type Password..."
                />
              </Stack>

              <Stack gap={33} mt={25}>
                <Button
                  type="submit"
                  fz={18}
                  fw={500}
                  c="#252525"
                  w={600}
                  h={60}
                  radius={60}
                  bg={"#DDC58F"}
                  loading={loading}
                >
                  Sign In
                </Button>

                <Divider
                  fz={18}
                  fw={500}
                  color={"white"}
                  label="Or"
                  styles={{ label: { color: "white" } }}
                />

                <Button
                  onClick={() => navigate("/register")}
                  fz={18}
                  fw={500}
                  style={{ borderColor: "#DDC58F" }}
                  color="white"
                  w={600}
                  h={60}
                  radius={22}
                  variant="outline"
                >
                  Register
                </Button>
              </Stack>
            </form>
          </Stack>

          <Image w={660} h={605} src="./login-image.png" />
        </Group>
      </Container>
    </Paper>
  );
}

export default LoginPage;
