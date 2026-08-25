import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>

      {/* Logo */}
      <View style={styles.logoArea}>
        <Text style={styles.logo}>⭐</Text>
        <Text style={styles.title}>Tela de Login</Text>
        <Text style={styles.subtitle}>
          Entre na sua conta
        </Text>
      </View>

      {/* Formulário */}
      <View style={styles.formArea}>

        {/* E-mail */}
        <Text style={styles.label}>E-mail</Text>

        <View style={styles.input}>
          <Text style={styles.placeholder}>
            Digite seu e-mail
          </Text>
        </View>

        {/* Senha */}
        <Text style={styles.label}>Senha</Text>

        <View style={styles.input}>
          <Text style={styles.placeholder}>
            Digite sua senha
          </Text>
        </View>

        {/* Botão Entrar */}
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            Entrar
          </Text>
        </Pressable>

        {/* Esqueci minha senha */}
        <Pressable>
          <Text style={styles.forgotPassword}>
            Esqueci minha senha
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  // 30% da tela para o logo
  logoArea: {
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    fontSize: 55,
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },

  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 6,
  },

  // 50% da tela para o formulário
  formArea: {
    flex: 0.5,
    paddingHorizontal: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginTop: 15,
  },

  // Campo visual
  input: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  placeholder: {
    fontSize: 15,
    color: '#9CA3AF',
  },

  // Botão
  button: {
    height: 52,
    backgroundColor: '#219653',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  // Link
  forgotPassword: {
    textAlign: 'center',
    color: '#219653',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 20,
  },
});