import {
  Box,
  Flex,
  Grid,
  Button,
  Text,
  Stack,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { ThemeContext } from "./ThemeContext";

function App() {
  const { isLoggedIn, toggleAuth } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const bgColor = theme === "light" ? "gray.100" : "gray.800";
  const cardBg = theme === "light" ? "white" : "gray.700";
  const textColor = theme === "light" ? "black" : "white";

  return (
    <Flex direction="column" minH="100vh" bg={bgColor} color={textColor}>
      {/* Navbar */}
      <Flex
        as="nav"
        p="4"
        justifyContent="space-between"
        alignItems="center"
        bg={theme === "light" ? "gray.200" : "gray.900"}
      >
        <Text fontWeight="bold">Dashboard</Text>
        <HStack spacing="4">
          <Button onClick={toggleAuth}>
            {isLoggedIn ? "Log Out" : "Log In"}
          </Button>
          <Button onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </Button>
        </HStack>
      </Flex>

      <Flex flex="1">
        {/* Sidebar */}
        <VStack
          spacing="4"
          p="4"
          w={{ base: "0", md: "200px" }}
          bg={theme === "light" ? "gray.200" : "gray.900"}
          display={{ base: "none", md: "flex" }}
          align="start"
        >
          <Text fontWeight="bold">Sidebar</Text>
          {isLoggedIn ? (
            <Text>Welcome, User!</Text>
          ) : (
            <Text>Please log in</Text>
          )}
        </VStack>

        {/* Main Content */}
        <Box flex="1" p="4">
          <Grid
            templateColumns={{
              base: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            }}
            gap="4"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <Box
                key={idx}
                p="4"
                bg={cardBg}
                shadow="md"
                borderRadius="md"
                textAlign="center"
              >
                Product {idx + 1}
              </Box>
            ))}
          </Grid>
        </Box>
      </Flex>

      {/* Footer */}
      <Box
        as="footer"
        p="4"
        bg={theme === "light" ? "gray.200" : "gray.900"}
        textAlign="center"
      >
        Footer Content
      </Box>
    </Flex>
  );
}

export default App;
