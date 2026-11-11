// src/feature/auth/screens/AgentLoginScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import { useAuth } from "../hook/useAuth";
import { Images } from "../../../constants/images";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

export function AgentLoginScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();
  const { login, isLoginLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const errs: { email?: string; password?: string } = {};
    if (!email.trim()) {
      errs.email = "Email is required";
    } else if (!email.includes("@")) {
      errs.email = "Please enter a valid email address";
    }

    if (!password) {
      errs.password = "Password is required";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    try {
      const res = await login({
        email: email.trim().toLowerCase(),
        password,
      });

      if (res.success) {
        showSuccess("Login successful! Welcome back.");
      } else {
        showError(res.message || res.error || "Login failed. Please check your credentials.");
      }
    } catch (err: any) {
      console.error("Agent login error:", err);
      const errMsg =
        err?.data?.error ||
        err?.data?.message ||
        err?.message ||
        "Invalid email or password. Please try again.";
      showError(errMsg);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.bgPrimary }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 20,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* HERO BRAND HEADER */}
        <View style={styles.heroSection}>
          <View style={styles.logoWrapper}>
            <Image
              source={Images.headerLogo}
              style={styles.brandLogo}
              resizeMode="contain"
            />
          </View>

          <View style={[styles.portalBadge, { backgroundColor: colors.primary + "18" }]}>
            <Text style={[styles.portalBadgeText, { color: colors.primary }]}>
              AGENT PORTAL
            </Text>
          </View>

          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Agent Login
          </Text>
          <Text style={[styles.subtitle, { color: colors.textTertiary }]}>
            Welcome back! Enter your credentials to manage referrals and commissions.
          </Text>
        </View>

        {/* LOGIN FORM CARD */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <Input
            label="Email Address"
            placeholder="agent@eduintern.in"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            autoCapitalize="none"
            keyboardType="email-address"
            error={errors.email}
            leftIcon={<Mail size={18} color={colors.textMuted} />}
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            secureTextEntry={!showPassword}
            error={errors.password}
            leftIcon={<Lock size={18} color={colors.textMuted} />}
            rightIcon={
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                {showPassword ? (
                  <EyeOff size={18} color={colors.textMuted} />
                ) : (
                  <Eye size={18} color={colors.textMuted} />
                )}
              </TouchableOpacity>
            }
          />

          <Button
            title={isLoginLoading ? "Signing in..." : "Sign in to Dashboard"}
            icon={<LogIn size={18} color="#FFFFFF" />}
            size="lg"
            loading={isLoginLoading}
            onPress={handleLogin}
            style={styles.submitBtn}
          />

          <TouchableOpacity
            style={styles.helpLink}
            onPress={() => {
              showSuccess("For agent account assistance, contact admin at support@eduintern.in");
            }}
          >
            <Text style={[styles.helpText, { color: colors.textTertiary }]}>
              Need help?{" "}
              <Text style={{ color: colors.primary, fontWeight: "600" }}>
                Contact Support
              </Text>
            </Text>
          </TouchableOpacity>
        </View>

        {/* FEATURE HIGHLIGHTS */}
        <View style={styles.featuresRow}>
          <View style={[styles.featureCard, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}>
            <Text style={styles.featureEmoji}>💰</Text>
            <Text style={[styles.featureTitle, { color: colors.textPrimary }]}>Commission</Text>
            <Text style={[styles.featureDesc, { color: colors.textMuted }]}>Real-time updates</Text>
          </View>

          <View style={[styles.featureCard, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}>
            <Text style={styles.featureEmoji}>👥</Text>
            <Text style={[styles.featureTitle, { color: colors.textPrimary }]}>Students</Text>
            <Text style={[styles.featureDesc, { color: colors.textMuted }]}>Track referrals</Text>
          </View>

          <View style={[styles.featureCard, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}>
            <Text style={styles.featureEmoji}>📊</Text>
            <Text style={[styles.featureTitle, { color: colors.textPrimary }]}>Analytics</Text>
            <Text style={[styles.featureDesc, { color: colors.textMuted }]}>Performance</Text>
          </View>
        </View>

        {/* FOOTER BADGE */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textMuted }]}>
            EduIntern UGC Internship LMS • Agent Panel
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    flexGrow: 1,
    justifyContent: "center",
  },
  heroSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  logoWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  brandLogo: {
    width: 240,
    height: 62,
  },
  portalBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    marginBottom: 10,
  },
  portalBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    textAlign: "center",
    paddingHorizontal: 16,
    lineHeight: 18,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  submitBtn: {
    marginTop: 12,
  },
  helpLink: {
    alignItems: "center",
    marginTop: 18,
  },
  helpText: {
    fontSize: 13,
  },
  featuresRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 24,
  },
  featureCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  featureEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 10,
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    marginTop: 28,
  },
  footerText: {
    fontSize: 11,
    letterSpacing: 0.3,
  },
});

export default AgentLoginScreen;
