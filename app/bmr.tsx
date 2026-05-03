import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Gender = "male" | "female";

export default function BmrScreen() {
  const [gender, setGender] = useState<Gender>("male");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [result, setResult] = useState(0);

  const calculated = useMemo(() => {
    const w = Number(weight);
    const h = Number(height);
    const a = Number(age);

    if (!w || !h || !a) return 0;

    const base =
      gender === "male"
        ? 66 + 13.7 * w + 5 * h - 6.8 * a
        : 665 + 9.6 * w + 1.8 * h - 4.7 * a;

    return Math.round(base * 10) / 10;
  }, [age, gender, height, weight]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>BMR Calculator</Text>
        <Text style={styles.bannerSubtitle}>
          อัตราการเผาผลาญพลังงานพื้นฐานของร่างกาย
        </Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>เพศ (Gender)</Text>
        <View style={styles.genderRow}>
          <GenderCard
            active={gender === "male"}
            emoji="👨"
            label="ชาย"
            onPress={() => setGender("male")}
          />
          <GenderCard
            active={gender === "female"}
            emoji="👩"
            label="หญิง"
            onPress={() => setGender("female")}
          />
        </View>

        <View style={styles.row}>
          <InputField
            label="น้ำหนัก (kg)"
            value={weight}
            onChangeText={setWeight}
            placeholder="เช่น 59"
          />
          <InputField
            label="ส่วนสูง (cm)"
            value={height}
            onChangeText={setHeight}
            placeholder="เช่น 168"
          />
        </View>

        <InputField
          label="อายุ (ปี)"
          value={age}
          onChangeText={setAge}
          placeholder="เช่น 22"
          wide
        />

        <Pressable style={styles.button} onPress={() => setResult(calculated)}>
          <Text style={styles.buttonText}>คำนวณหาค่า BMR</Text>
        </Pressable>

        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>BMR ของคุณคือ</Text>
          <Text style={styles.resultValue}>
            {result ? result.toFixed(1) : "-"}
          </Text>
          <Text style={styles.resultUnit}>แคลอรี / วัน</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function GenderCard({
  active,
  emoji,
  label,
  onPress,
}: {
  active: boolean;
  emoji: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.genderCard, active && styles.genderCardActive]}
      onPress={onPress}
    >
      <View style={styles.genderIconCircle}>
        <Text style={styles.genderEmoji}>{emoji}</Text>
      </View>
      <Text style={[styles.genderLabel, active && styles.genderLabelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  wide = false,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  wide?: boolean;
}) {
  return (
    <View style={[styles.fieldWrap, wide && styles.fieldWrapWide]}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType="numeric"
        placeholderTextColor="#b9b7c8"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f4fb",
  },
  content: {
    paddingBottom: 16,
  },
  banner: {
    height: 170,
    backgroundColor: "#5871e2",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  bannerTitle: {
    fontFamily: "Prompt_700Bold",
    fontSize: 28,
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
  },
  bannerSubtitle: {
    fontFamily: "Prompt_400Regular",
    fontSize: 14,
    color: "#fff",
    textAlign: "center",
  },

  body: {
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  sectionTitle: {
    fontFamily: "Prompt_700Bold",
    fontSize: 16,
    color: "#31313a",
    marginBottom: 8,
  },
  genderRow: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 18,
  },
  genderCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 18,
    minHeight: 100,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#f0eef4",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  genderCardActive: {
    borderColor: "#5871e2",
    backgroundColor: "#fff2f8",
  },
  genderIconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#ffd44d",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  genderEmoji: {
    fontSize: 40,
  },
  genderLabel: {
    fontFamily: "Prompt_500Medium",
    fontSize: 16,
    color: "#2f2f37",
  },
  genderLabelActive: {
    color: "#5871e2",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  fieldWrap: {
    flex: 1,
    marginBottom: 12,
  },
  fieldWrapWide: {
    width: "100%",
  },
  fieldLabel: {
    fontFamily: "Prompt_700Bold",
    fontSize: 18,
    color: "#31313a",
    marginBottom: 10,
  },
  input: {
    height: 58,
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 18,
    color: "#2d2d35",
    fontFamily: "Prompt_400Regular",
    borderWidth: 1,
    borderColor: "#f0eef4",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  button: {
    marginTop: 10,
    backgroundColor: "#5871e2",
    borderRadius: 18,
    minHeight: 62,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#5871e2",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontFamily: "Prompt_700Bold",
    fontSize: 18,
  },
  resultCard: {
    marginTop: 16,
    backgroundColor: "#fff",
    borderRadius: 22,
    paddingVertical: 22,
    paddingHorizontal: 20,
    minHeight: 150,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  resultTitle: {
    fontFamily: "Prompt_700Bold",
    fontSize: 16,
    color: "#2f2f37",
    textAlign: "center",
  },
  resultValue: {
    marginTop: 4,
    fontFamily: "Prompt_700Bold",
    fontSize: 36,
    lineHeight: 44,
    color: "#5871e2",
    textAlign: "center",
    includeFontPadding: true,
  },
  resultUnit: {
    marginTop: 2,
    fontFamily: "Prompt_400Regular",
    fontSize: 13,
    color: "#a7a3b0",
    textAlign: "center",
  },
});
