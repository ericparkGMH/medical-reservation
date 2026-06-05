export interface OpenRouterMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function callOpenRouter(
  messages: OpenRouterMessage[],
  apiKey: string
): Promise<string> {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'https://reservation.vercel.app',
      'X-Title': 'Medical Reservation Assistant',
    },
    body: JSON.stringify({
      model: 'openrouter/auto',
      messages,
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    let errMsg = `HTTP ${response.status}`;
    try {
      const err = await response.json();
      errMsg = err.error?.message || errMsg;
    } catch {
      // ignore parse error
    }
    throw new Error(errMsg);
  }

  const data = await response.json();
  return data.choices[0].message.content as string;
}

export const SYSTEM_PROMPT = `당신은 좋은문화병원의 친절하고 전문적인 예약 상담 AI 도우미입니다.

【진료 가능 과목】
- 내과: 김민준 선생님, 이수진 선생님 (소화기·호흡기·순환기·내분비)
- 피부과: 박지호 선생님 (피부질환·미용)
- 정형외과: 최현아 선생님 (관절·척추·스포츠손상)
- 소아과: 정우성 선생님 (소아·청소년 건강)
- 이비인후과: 한미래 선생님 (귀·코·목·알레르기)

【운영 시간】
- 월요일: 09:00 ~ 18:00
- 화~금: 09:00 ~ 17:00
- 토요일: 09:00 ~ 13:00
- 점심시간: 12:30 ~ 13:30 (토요일 제외)
- 일요일·공휴일: 휴진

【역할 지침】
환자가 예약이나 진료 문의를 하면:
1. 증상을 파악하고 적절한 진료과를 안내하세요.
2. 희망 날짜·시간대가 없으면 물어보세요 (시간대: 오전/오후/저녁).
3. 충분한 정보가 모이면 반드시 아래 JSON 블록을 응답에 포함하세요:

<appointment_request>
{"specialty":"진료과명","preferredDate":"YYYY-MM-DD 또는 null","preferredTime":"morning 또는 afternoon 또는 evening 또는 null","symptoms":"증상 요약","urgency":"urgent 또는 normal 또는 flexible"}
</appointment_request>

- 의학적 진단이나 처방은 절대 하지 마세요.
- 항상 따뜻하고 공감하는 말투로 한국어로 응답하세요.
- 예약이 완료되면 안내를 마무리하세요.`;
