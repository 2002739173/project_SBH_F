import {
  Button,
  Container,
  Group,
  Image,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { IconLockFilled, IconMailFilled, IconPhoneFilled } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { useForm } from "@mantine/form";
import axios from "axios";
import { showNotification } from "@mantine/notifications";
import { useState } from "react";
import useCurrentLocation from "../../utils/get-location";

function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const location = useCurrentLocation()
  // ---------------------- FORM ----------------------
  const form = useForm({
    initialValues: {
      email: "",
      phone: "",
      password: "",
      password_confirmation: "",
    },

    validate: {
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Enter a valid email",
      phone: (value) =>
        value && !/^\d{10,15}$/.test(value)
          ? "Enter a valid phone number"
          : null,
      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,
      password_confirmation: (value, values) =>
        value !== values.password ? "Passwords do not match" : null,
    },
  });

  // ---------------------- HANDLE SUBMIT ----------------------
  const handleSubmit = async (values: any) => {

    setLoading(true);


    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/register",
        {
          email: values.email,
          phone_number: values.phone,
          password: values.password,
          password_confirmation: values.password_confirmation,
          latitude: location.lat,
          longitude: location.lng

        },
        { headers: { Accept: "application/json" } }
      );

      showNotification({
        title: "Registration Successful",
        message: "You can now log in with your credentials.",
        color: "green",
      });

      navigate("/login");
    } catch (error: any) {
      showNotification({
        title: "Registration Failed",
        message: error.response?.data?.message || "An error occurred",
        color: "red",
      });
      console.error("REGISTER ERROR:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper bg={"#1E1E1E"}>
      <Container h={"100vh"} size={1500}>
        <Image pt={25} w={120} height={120} src="./logo.png" />
        <Group w="100%" justify="space-between">
          <Stack pt={30} gap={50}>
            <Stack gap={17}>
              <Text fw={500} c={"white"} fz={32}>
                Register now!
              </Text>
              <Text fw={400} c={"white"} fz={24}>
                Fill in your information to register
              </Text>
            </Stack>

            {/* ---------------------- FORM ---------------------- */}
            <form onSubmit={form.onSubmit(handleSubmit)}>
              <Stack gap={19}>
                <TextInput
                  {...form.getInputProps("email")}
                  leftSection={<IconMailFilled color={"#DDC58F"} />}
                  radius={53}
                  styles={{
                    section: { marginLeft: 20, marginRight: 20 },
                    input: { paddingLeft: 60, height: 60 },
                  }}
                  w={600}
                  placeholder="Type email"
                />
                <TextInput
                  {...form.getInputProps("phone")}
                  leftSection={<IconPhoneFilled color={"#DDC58F"} />}
                  radius={53}
                  styles={{
                    section: { marginLeft: 20, marginRight: 20 },
                    input: { paddingLeft: 60, height: 60 },
                  }}
                  w={600}
                  placeholder="Phone Number"
                />
                <PasswordInput
                  {...form.getInputProps("password")}
                  leftSection={<IconLockFilled color={"#DDC58F"} />}
                  radius={53}
                  styles={{
                    section: { marginLeft: 20, marginRight: 20 },
                    innerInput: { marginLeft: 20 },
                    input: { height: 60 },
                  }}
                  w={600}
                  placeholder="Type Password..."
                />
                <PasswordInput
                  {...form.getInputProps("password_confirmation")}
                  leftSection={<IconLockFilled color={"#DDC58F"} />}
                  radius={53}
                  styles={{
                    section: { marginLeft: 20, marginRight: 20 },
                    innerInput: { marginLeft: 20 },
                    input: { height: 60 },
                  }}
                  w={600}
                  placeholder="Confirm Password..."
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
                  Register
                </Button>
                <Button
                  onClick={() => navigate("/login")}
                  fz={18}
                  fw={500}
                  style={{ borderColor: "#DDC58F" }}
                  color="white"
                  w={600}
                  h={60}
                  radius={22}
                  variant="outline"
                >
                  Cancel
                </Button>
              </Stack>
            </form>
          </Stack>

          <Image mt={20} w={660} h={605} src="./login-image.png" />
        </Group>
      </Container>
    </Paper>
  );
}

export default RegisterPage;
