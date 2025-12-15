export async function translateMessageText(text: string,
  targetLanguage: string = 'English') {
  const body = JSON.stringify({
    text,
    target_language: targetLanguage,
    glossary: [''],
    model: 'gpt-4o-mini',
  });

  try {
    const response = await fetch(
      'https://nhut-30090.motcaigido.xyz/translate',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body,
        redirect: 'follow',
      },
    );

    if (!response.ok) {
      return undefined;
    }

    const data = await response.json();
    return data?.translation || data?.translation || undefined;
  } catch (err) {
    return undefined;
  }
}
