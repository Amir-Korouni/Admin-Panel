import { signIn } from "@/app/api/service/auth/auth.service";
import type { LoginType } from "@/app/api/service/auth/schema/login.schema";
import { LoginForm } from "@/components/login-form";
import { useAuthentication } from "@/hooks/use-authentication";

const LoginPage = () => {
    const onAuthentication = useAuthentication();
    const login = async (data: LoginType) => {
        const LoginResponsive = await signIn(data);
        if (!LoginResponsive.isOK) return LoginResponsive.error.showToast();
        onAuthentication(LoginResponsive.data);
    }
    return (
        <section className="mx-auto w-full max-w-4xl">
            <LoginForm className="w-full" onSubmit={login} />
        </section>
    );
};

export default LoginPage;
