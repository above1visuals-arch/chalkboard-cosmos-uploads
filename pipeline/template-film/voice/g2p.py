import json,re,sys
D='/home/claude/ext/misaki/misaki/data/'
gold=json.load(open(D+'us_gold.json')); silver=json.load(open(D+'us_silver.json'))
OVR={"galaxy's": 'ɡˈæləksiz', 'molecules': 'mˈɑləkjˌulz', 'octaves': 'ˈɑktɪvz', 'comments': 'kˈɑmɛnts', 'dusty': 'dˈʌsti', 'lead': 'lˈɛd', 'finishes': 'fˈɪnɪʃᵻz', 'degrees': 'dəɡɹˈiz', 'arriving': 'əɹˈIvɪŋ', "earth's": 'ˈɜɹθs', "here's": 'hˈɪɹz', 'tvs': 'tˌivˈiz', 'minutes': 'mˈɪnəts', 'kilometers': 'kəlˈɑməɾəɹz', "that's": 'ðæts', 'gets': 'ɡˈɛts', 'leftovers': 'lˈɛftˌOvəɹz', 'tuttle': 'tˈʌɾᵊl', 'depends': 'dəpˈɛndz', 'spaghettification': 'spəɡˌɛɾəfəkˈAʃən', 'spoiler': 'spˈYlɚ', 'physicists': 'fˈɪzəsəsts', 'galaxies': 'ɡˈæləksiz', 'makes': 'mˈAks', 'volvo': 'vˈɑlvO', 'aliens': 'ˈAljənz', 'telescopes': 'tˈɛləskˌOps', 'dozens': 'dˈʌzənz', "today's": 'tədˈAz', "moon's": 'mˈunz', "saturn's": 'sˈæɾəɹnz', 'centimeters': 'sˈɛntəmˌiɾəɹz', 'planets': 'plˈænəts', 'enrico': 'ɛnɹˈikO', 'rockets': 'ɹˈɑkəts', 'civilizations': 'sˌɪvələzˈAʃənz', 'canis': 'kˈAnɪs', 'majoris': 'məʤˈɔɹɪs', 'hypergiant': 'hˈIpəɹʤˌIənt', 'cities': 'sˈɪɾiz', 'neutrons': 'nˈutɹˌɑnz', "what's": 'wˌʌts', 'predictions': 'pɹidˈɪkʃənz', 'lived': 'lˈɪvd', 'vera': 'vˈɛɹə', 'rubin': 'ɹˈubɪn', 'noticed': 'nˈOɾɪst', 'detectors': 'dətˈɛktəɹz', 'dinosaurs': 'dˈInəsˌɔɹz', 'swallowed': 'swˈɑlOd', 'orbits': 'ˈɔɹbəts', 'comets': 'kˈɑməts', 'animals': 'ˈænəmᵊlz', 'suggested': 'səɡʤˈɛstᵻd', 'visits': 'vˈɪzəts', 'thorne': 'θˈɔɹn', 'gps': 'ʤˌipˌiˈɛs', 'satellites': 'sˈæDᵊlˌIts', 'oumuamua': 'Omˌuəmˈuə', 'harvard': 'hˈɑɹvəɹd', 'atlas': 'ˈætləs', 'figured': 'fˈɪɡjəɹd', 'zeros': 'zˈɪɹOz', 'detected': 'dətˈɛktᵻd', 'revealed': 'ɹəvˈild', 'reanalyzed': 'ɹiˈænəlˌIzd', 'decades': 'dˈɛkAdz', "mercury's": 'mˈɜɹkjəɹiz', "einstein's": 'ˈInstˌInz', 'equations': 'ɪkwˈAʒənz', 'sagittarius': 'sˌæʤɪtˈɛɹiəs', 'wormholes': 'wˈɜɹmhˌOlz', 'wormhole': 'wˈɜɹmhˌOl', 'shortcuts': 'ʃˈɔɹtkˌʌts', 'rosen': 'ɹˈOzən', 'reveals': 'ɹəvˈilz', 'shouted': 'ʃˈWDᵻd', 'experts': 'ˈɛkspəɹts', 'arecibo': 'ˌɑɹəsˈibO', 'explains': 'ɪksplˈAnz', 'latecomers': 'lˈAtkʌməɹz', 'exists': 'ɪɡzˈɪsts', 'collide': 'kəlˈId', 'directions': 'dəɹˈɛkʃənz', 'reflected': 'ɹəflˈɛktəd', 'seasons': 'sˈizənz', "suns'": 'sˈʌnz', 'washed': 'wˈɑʃt', 'replaced': 'ɹəplˈAst', 'tv': 'tˌivˈi', 'ancestors': 'ˈænsɛstəɹz', 'carries': 'kˈæɹiz', 'mountains': 'mˈWntənz', 'ingredients': 'ɪŋɡɹˈidiənts', "sun's": 'sˈʌnz', 'extinctions': 'ɪkstˈɪŋkʃənz', 'thousandths': 'θˈWzəndθs', 'coastlines': 'kˈOstlInz', 'explodes': 'ɪksplˈOdz', 'limits': 'lˈɪmɪts', "anyone's": 'ˈɛniwˌʌnz', 'fahrenheit': 'fˈæɹənhˌIt', 'elements': 'ˈɛləmənts', 'sealed': 'sˈild'}
def look(w):
    lw=w.lower()
    if lw in OVR: return OVR[lw]
    for d in (gold,silver):
        for k in (w,lw,lw.capitalize()):
            if k in d:
                v=d[k]
                if isinstance(v,dict): v=v.get('DEFAULT') or next(iter(v.values()))
                return v
    return None
def g2p(text):
    out=[];miss=[]
    for tok in re.findall(r"[A-Za-z']+|[.,!?:;]",text):
        if re.match(r"[.,!?:;]",tok): out.append(tok); continue
        p=look(tok)
        if tok.lower()=='a': p='ɐ'
        if p is None: miss.append(tok); p='?'
        out.append(' '+p)
    # 'the' -> ðə before a consonant
    for i,x in enumerate(out):
        if x==' ði' and i+1<len(out):
            nxt=out[i+1].strip().lstrip('ˈˌ')
            if nxt and nxt[0] not in 'aeiouæɑɔəɛɪʊʌAIOWYɜ': out[i]=' ðə'
    s=''.join(out).strip()
    return s,miss
if __name__=='__main__':
    for L in json.load(open(sys.argv[1])):
        s,m=g2p(L['text']); print(L['id'],m); print('  ',s)
