// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   Field,
//   FieldDescription,
//   FieldGroup,
//   FieldLabel,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"

// export function LoginForm({
//   className,
//   ...props
// }) {
//   return (
//     <div className={cn("flex flex-col gap-6", className)} {...props}>
//       <Card>
//         <CardHeader>
//           <CardTitle>Login to your account</CardTitle>
//           <CardDescription>
//             Enter your email below to login to your account
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form>
//             <FieldGroup>
//               <Field>
//                 <FieldLabel htmlFor="email">Email</FieldLabel>
//                 <Input id="email" type="email" placeholder="m@example.com" required />
//               </Field>
//               <Field>
//                 <div className="flex items-center">
//                   <FieldLabel htmlFor="password">Password</FieldLabel>
//                   <a
//                     href="#"
//                     className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
//                     Forgot your password?
//                   </a>
//                 </div>
//                 <Input id="password" type="password" required />
//               </Field>
//               <Field>
//                 <Button type="submit">Login</Button>
//                 {/* <Button variant="outline" type="button">
//                   Login with Google
//                 </Button> */}
//                 <FieldDescription className="text-center">
//                   Don&apos;t have an account? <a href="/signup">Sign up</a>
//                 </FieldDescription>
//               </Field>
//             </FieldGroup>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }  






import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function LoginForm({
  className,
  ...props
}) {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({

    email: "",

    password: ""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const response = await login(formData);

      alert(response.message);

      navigate("/dashboard");

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Something went wrong."

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className={cn("flex flex-col gap-6", className)} {...props}>

      <Card>

        <CardHeader>

          <CardTitle>

            Login to your account

          </CardTitle>

          <CardDescription>

            Enter your email below to login to your account

          </CardDescription>

        </CardHeader>

        <CardContent>

          <form onSubmit={handleSubmit}>

            <FieldGroup>

              <Field>

                <FieldLabel htmlFor="email">

                  Email

                </FieldLabel>

                <Input

                  id="email"

                  name="email"

                  type="email"

                  placeholder="m@example.com"

                  value={formData.email}

                  onChange={handleChange}

                  required

                />

              </Field>

              <Field>

                <div className="flex items-center">

                  <FieldLabel htmlFor="password">

                    Password

                  </FieldLabel>

                </div>

                <Input

                  id="password"

                  name="password"

                  type="password"

                  value={formData.password}

                  onChange={handleChange}

                  required

                />

              </Field>

              <Field>

                <Button

                  type="submit"

                  disabled={loading}

                >

                  {

                    loading

                      ? "Logging In..."

                      : "Login"

                  }

                </Button>

                <FieldDescription className="text-center">

                  Don't have an account?

                  {" "}

                  <a href="/signup">

                    Sign up

                  </a>

                </FieldDescription>

              </Field>

            </FieldGroup>

          </form>

        </CardContent>

      </Card>

    </div>

  );

}