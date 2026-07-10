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

// export function SignupForm({
//   className,
//   ...props
// }) {
//   return (
//     <Card className={className} {...props}>
//       <CardHeader>
//         <CardTitle>Create an account</CardTitle>
//         <CardDescription>
//           Enter your information below to create your account
//         </CardDescription>
//       </CardHeader>
//       <CardContent>
//         <form>
//           <FieldGroup>
//             <Field>
//               <FieldLabel htmlFor="name">Full Name</FieldLabel>
//               <Input id="name" type="text" placeholder="John Doe" required />
//             </Field>
//             <Field>
//               <FieldLabel htmlFor="email">Email</FieldLabel>
//               <Input id="email" type="email" placeholder="m@example.com" required />
//               <FieldDescription>
//                 We&apos;ll use this to contact you. We will not share your email
//                 with anyone else.
//               </FieldDescription>
//             </Field>
//             <Field>
//               <FieldLabel htmlFor="password">Password</FieldLabel>
//               <Input id="password" type="password" required />
//               <FieldDescription>
//                 Must be at least 8 characters long.
//               </FieldDescription>
//             </Field>
//             <Field>
//               <FieldLabel htmlFor="confirm-password">
//                 Confirm Password
//               </FieldLabel>
//               <Input id="confirm-password" type="password" required />
//               <FieldDescription>Please confirm your password.</FieldDescription>
//             </Field>
//             <FieldGroup>
//               <Field>
//                 <Button type="submit">Create Account</Button>
//                 {/* <Button variant="outline" type="button">
//                   Sign up with Google
//                 </Button> */}
//                 <FieldDescription className="px-6 text-center">
//                   Already have an account? <a href="/login">Sign in</a>
//                 </FieldDescription>
//               </Field>
//             </FieldGroup>
//           </FieldGroup>
//         </form>
//       </CardContent>
//     </Card>
//   );
// }









import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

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

export function SignupForm({
  className,
  ...props
}) {

  const navigate = useNavigate();

  const { signup } = useAuth();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({

    fullName: "",

    email: "",

    password: "",

    confirmPassword: ""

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

      const response = await signup(formData);

      alert(response.message);

      navigate("/login");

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

    <Card className={className} {...props}>

      <CardHeader>

        <CardTitle>Create an account</CardTitle>

        <CardDescription>

          Enter your information below to create your account

        </CardDescription>

      </CardHeader>

      <CardContent>

        <form onSubmit={handleSubmit}>

          <FieldGroup>

            <Field>

              <FieldLabel htmlFor="fullName">

                Full Name

              </FieldLabel>

              <Input

                id="fullName"

                name="fullName"

                type="text"

                placeholder="John Doe"

                value={formData.fullName}

                onChange={handleChange}

                required

              />

            </Field>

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

              <FieldDescription>

                We'll use this to contact you.

              </FieldDescription>

            </Field>

            <Field>

              <FieldLabel htmlFor="password">

                Password

              </FieldLabel>

              <Input

                id="password"

                name="password"

                type="password"

                value={formData.password}

                onChange={handleChange}

                required

              />

              <FieldDescription>

                Must be at least 8 characters long.

              </FieldDescription>

            </Field>

            <Field>

              <FieldLabel htmlFor="confirmPassword">

                Confirm Password

              </FieldLabel>

              <Input

                id="confirmPassword"

                name="confirmPassword"

                type="password"

                value={formData.confirmPassword}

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

                    ? "Creating Account..."

                    : "Create Account"

                }

              </Button>

              <FieldDescription className="px-6 text-center">

                Already have an account?

                {" "}

                <a href="/login">

                  Sign in

                </a>

              </FieldDescription>

            </Field>

          </FieldGroup>

        </form>

      </CardContent>

    </Card>

  );

}