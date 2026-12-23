import { signUp } from "@/app/api/service/auth/auth.service";
import type { RegisterType } from "@/app/api/service/auth/schema/register.schema";
import { SignupForm } from "@/components/signup-form";
import { useAuthentication } from "@/hooks/use-authentication";

const RegisterPage = () => {
    const onAuthentication = useAuthentication();
    const register = async (data: RegisterType) => {
        const SignUpResponse = await signUp(data);
        if (!SignUpResponse.isOK) return SignUpResponse.error.showToast();
        onAuthentication(SignUpResponse.data);
    }
    return (
        <section className="flex w-full flex-1">
            <SignupForm className="w-full" onSubmit={register} />
        </section>
    );
};

export default RegisterPage;
